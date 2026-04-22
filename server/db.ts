import { eq, and, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, albums, Album, InsertAlbum, photos, Photo, InsertPhoto } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ==================== Albums ====================

export async function getAlbumsByUserId(userId: number): Promise<Album[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(albums).where(eq(albums.userId, userId)).orderBy(desc(albums.updatedAt));
}

export async function getAlbumById(albumId: number, userId: number): Promise<Album | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(albums).where(and(eq(albums.id, albumId), eq(albums.userId, userId))).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createAlbum(userId: number, data: Omit<InsertAlbum, 'userId'>): Promise<Album | null> {
  const db = await getDb();
  if (!db) return null;
  try {
    const result = await db.insert(albums).values({ ...data, userId });
    const albumId = result[0].insertId as number;
    const album = await getAlbumById(albumId, userId);
    return album ?? null;
  } catch (error) {
    console.error("[Database] Failed to create album:", error);
    return null;
  }
}

export async function updateAlbum(albumId: number, userId: number, data: Partial<Omit<Album, 'id' | 'userId' | 'createdAt'>>): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    await db.update(albums).set(data).where(and(eq(albums.id, albumId), eq(albums.userId, userId)));
  } catch (error) {
    console.error("[Database] Failed to update album:", error);
  }
}

export async function deleteAlbum(albumId: number, userId: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    await db.delete(albums).where(and(eq(albums.id, albumId), eq(albums.userId, userId)));
  } catch (error) {
    console.error("[Database] Failed to delete album:", error);
  }
}

// ==================== Photos ====================

export async function getPhotosByAlbumId(albumId: number, userId: number): Promise<Photo[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(photos).where(and(eq(photos.albumId, albumId), eq(photos.userId, userId))).orderBy(desc(photos.capturedAt));
}

export async function getPhotoById(photoId: number, userId: number): Promise<Photo | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(photos).where(and(eq(photos.id, photoId), eq(photos.userId, userId))).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createPhoto(userId: number, data: Omit<InsertPhoto, 'userId'>): Promise<Photo | null> {
  const db = await getDb();
  if (!db) return null;
  try {
    const result = await db.insert(photos).values({ ...data, userId });
    const photoId = result[0].insertId as number;
    const photo = await getPhotoById(photoId, userId);
    return photo ?? null;
  } catch (error) {
    console.error("[Database] Failed to create photo:", error);
    return null;
  }
}

export async function updatePhoto(photoId: number, userId: number, data: Partial<Omit<Photo, 'id' | 'userId' | 'albumId' | 'createdAt'>>): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    await db.update(photos).set(data).where(and(eq(photos.id, photoId), eq(photos.userId, userId)));
  } catch (error) {
    console.error("[Database] Failed to update photo:", error);
  }
}

export async function deletePhoto(photoId: number, userId: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  try {
    await db.delete(photos).where(and(eq(photos.id, photoId), eq(photos.userId, userId)));
  } catch (error) {
    console.error("[Database] Failed to delete photo:", error);
  }
}

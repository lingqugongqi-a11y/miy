import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, longtext, foreignKey } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Albums table - 一株ごとの成長記録
 */
export const albums = mysqlTable(
  "albums",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    species: varchar("species", { length: 255 }).notNull(),
    description: text("description"),
    coverUrl: text("coverUrl"),
    coverPublicId: varchar("coverPublicId", { length: 255 }),
    photoCount: int("photoCount").default(0).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "albums_userId_fk",
    }),
  ]
);

export type Album = typeof albums.$inferSelect;
export type InsertAlbum = typeof albums.$inferInsert;

/**
 * Photos table - 写真記録
 */
export const photos = mysqlTable(
  "photos",
  {
    id: int("id").autoincrement().primaryKey(),
    albumId: int("albumId").notNull(),
    userId: int("userId").notNull(),
    url: text("url").notNull(),
    publicId: varchar("publicId", { length: 255 }).notNull(),
    memo: text("memo"),
    capturedAt: timestamp("capturedAt"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.albumId],
      foreignColumns: [albums.id],
      name: "photos_albumId_fk",
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "photos_userId_fk",
    }),
  ]
);

export type Photo = typeof photos.$inferSelect;
export type InsertPhoto = typeof photos.$inferInsert;

/**
 * Relations
 */
export const usersRelations = relations(users, ({ many }) => ({
  albums: many(albums),
  photos: many(photos),
}));

export const albumsRelations = relations(albums, ({ one, many }) => ({
  user: one(users, {
    fields: [albums.userId],
    references: [users.id],
  }),
  photos: many(photos),
}));

export const photosRelations = relations(photos, ({ one }) => ({
  album: one(albums, {
    fields: [photos.albumId],
    references: [albums.id],
  }),
  user: one(users, {
    fields: [photos.userId],
    references: [users.id],
  }),
}));

/**
 * Timelapse videos table - タイムラプス動画
 */
export const timelapses = mysqlTable(
  "timelapses",
  {
    id: int("id").autoincrement().primaryKey(),
    albumId: int("albumId").notNull(),
    userId: int("userId").notNull(),
    url: text("url").notNull(),
    publicId: varchar("publicId", { length: 255 }).notNull(),
    duration: int("duration"),
    frameCount: int("frameCount"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.albumId],
      foreignColumns: [albums.id],
      name: "timelapses_albumId_fk",
    }),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "timelapses_userId_fk",
    }),
  ]
);

export type Timelapse = typeof timelapses.$inferSelect;
export type InsertTimelapse = typeof timelapses.$inferInsert;

/**
 * Relations (updated)
 */
export const albumsRelationsUpdated = relations(albums, ({ one, many }) => ({
  user: one(users, {
    fields: [albums.userId],
    references: [users.id],
  }),
  photos: many(photos),
  timelapses: many(timelapses),
}));

export const timelapsesRelations = relations(timelapses, ({ one }) => ({
  album: one(albums, {
    fields: [timelapses.albumId],
    references: [albums.id],
  }),
  user: one(users, {
    fields: [timelapses.userId],
    references: [users.id],
  }),
}))
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import * as db from "./db";
import { z } from "zod";

export const appRouter = router({
  // ==================== Auth ====================
  auth: router({
    me: publicProcedure.query(async ({ ctx }) => {
      return ctx.user || null;
    }),
    logout: protectedProcedure.mutation(async ({ ctx }) => {
      ctx.res.setHeader("Set-Cookie", "session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 UTC;");
      return { success: true };
    }),
  }),

  // ==================== Albums ====================
  albums: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return await db.getAlbumsByUserId(ctx.user.id);
    }),
    create: protectedProcedure
      .input(
        z.object({
          name: z.string().min(1),
          species: z.string().min(1),
          description: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return await db.createAlbum({
          userId: ctx.user.id,
          name: input.name,
          species: input.species,
          description: input.description || null,
        });
      }),
    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          name: z.string().optional(),
          species: z.string().optional(),
          description: z.string().optional(),
          coverUrl: z.string().optional(),
          coverPublicId: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const album = await db.getAlbumById(input.id, ctx.user.id);
        if (!album) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Album not found" });
        }

        const updateData: any = {};
        if (input.name !== undefined) updateData.name = input.name;
        if (input.species !== undefined) updateData.species = input.species;
        if (input.description !== undefined) updateData.description = input.description;
        if (input.coverUrl !== undefined) updateData.coverUrl = input.coverUrl;
        if (input.coverPublicId !== undefined) updateData.coverPublicId = input.coverPublicId;

        await db.updateAlbum(input.id, ctx.user.id, updateData);
        return await db.getAlbumById(input.id, ctx.user.id);
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const album = await db.getAlbumById(input.id, ctx.user.id);
        if (!album) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Album not found" });
        }

        await db.deleteAlbum(input.id, ctx.user.id);
        return { success: true };
      }),
  }),

  // ==================== Photos ====================
  photos: router({
    list: protectedProcedure
      .input(z.object({ albumId: z.number() }))
      .query(async ({ ctx, input }) => {
        const album = await db.getAlbumById(input.albumId, ctx.user.id);
        if (!album) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Album not found" });
        }

        return await db.getPhotosByAlbumId(input.albumId, ctx.user.id);
      }),
    create: protectedProcedure
      .input(
        z.object({
          albumId: z.number(),
          url: z.string(),
          publicId: z.string(),
          memo: z.string().optional(),
          capturedAt: z.date().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const album = await db.getAlbumById(input.albumId, ctx.user.id);
        if (!album) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Album not found" });
        }

        const photo = await db.createPhoto({
          albumId: input.albumId,
          userId: ctx.user.id,
          url: input.url,
          publicId: input.publicId,
          memo: input.memo || null,
          capturedAt: input.capturedAt || new Date(),
        });

        // Update photo count
        const photos = await db.getPhotosByAlbumId(input.albumId, ctx.user.id);
        await db.updateAlbum(input.albumId, ctx.user.id, { photoCount: photos.length });

        return photo;
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.number(), albumId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const album = await db.getAlbumById(input.albumId, ctx.user.id);
        if (!album) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Album not found" });
        }

        await db.deletePhoto(input.id, ctx.user.id);

        // Update photo count
        const photos = await db.getPhotosByAlbumId(input.albumId, ctx.user.id);
        await db.updateAlbum(input.albumId, ctx.user.id, { photoCount: photos.length });

        return { success: true };
      }),
  }),

  // ==================== Timelapse (Slideshow) ====================
  timelapse: router({
    photos: protectedProcedure
      .input(z.object({ albumId: z.number() }))
      .query(async ({ ctx, input }) => {
        const album = await db.getAlbumById(input.albumId, ctx.user.id);
        if (!album) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Album not found" });
        }

        return await db.getPhotosByAlbumId(input.albumId, ctx.user.id);
      }),
  }),
});

export type AppRouter = typeof appRouter;

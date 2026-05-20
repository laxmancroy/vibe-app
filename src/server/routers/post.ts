import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../trpc";
import { db } from "../db";

export const postRouter = router({
  getPosts: publicProcedure.query(async () => {
    return await db.post.findMany({
      where: { published: true },
      include: { author: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
    });
  }),

  getMyPosts: protectedProcedure.query(async ({ ctx }) => {
    return await db.post.findMany({
      where: { authorId: (ctx.session.user as any).id },
      orderBy: { createdAt: "desc" },
    });
  }),

  getPostById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      const post = await db.post.findUnique({
        where: { id: input.id },
        include: { author: { select: { name: true } } },
      });

      if (!post) throw new Error("Post not found");
      return post;
    }),

  createPost: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1, "Title is required"),
        content: z.string().min(1, "Content is required"),
        published: z.boolean().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const post = await db.post.create({
        data: {
          title: input.title,
          content: input.content,
          published: input.published ?? true,
          authorId: (ctx.session.user as any).id,
        },
      });
      return post;
    }),

  updatePost: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().min(1, "Title is required"),
        content: z.string().min(1, "Content is required"),
        published: z.boolean().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const post = await db.post.findUnique({
        where: { id: input.id },
      });

      if (!post) throw new Error("Post not found");
      if (post.authorId !== (ctx.session.user as any).id) {
        throw new Error("Unauthorized to edit this post");
      }

      return await db.post.update({
        where: { id: input.id },
        data: {
          title: input.title,
          content: input.content,
          published: input.published,
        },
      });
    }),

  deletePost: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const post = await db.post.findUnique({
        where: { id: input.id },
      });

      if (!post) throw new Error("Post not found");
      if (post.authorId !== (ctx.session.user as any).id) {
        throw new Error("Unauthorized to delete this post");
      }

      await db.post.delete({
        where: { id: input.id },
      });

      return { success: true };
    }),
});

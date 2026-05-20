import { z } from "zod";
import { router, publicProcedure } from "../trpc";
import { db } from "../db";
import bcrypt from "bcrypt";

export const authRouter = router({
  register: publicProcedure
    .input(
      z.object({
        name: z.string().min(2, "Name is too short"),
        email: z.string().email("Invalid email"),
        password: z.string().min(6, "Password must be at least 6 characters"),
      })
    )
    .mutation(async ({ input }) => {
      const existingUser = await db.user.findUnique({
        where: { email: input.email },
      });

      if (existingUser) {
        throw new Error("Email already in use");
      }

      const hashedPassword = await bcrypt.hash(input.password, 10);

      const user = await db.user.create({
        data: {
          name: input.name,
          email: input.email,
          password: hashedPassword,
        },
      });

      return { success: true, userId: user.id };
    }),
});

import { router } from "./trpc";
import { authRouter } from "./routers/auth";
import { postRouter } from "./routers/post";

export const appRouter = router({
  auth: authRouter,
  post: postRouter,
});

export type AppRouter = typeof appRouter;

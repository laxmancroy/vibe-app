import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth";

export async function createContext({ req }: { req: NextRequest }) {
  const session = await getServerSession(authOptions);

  return {
    session,
    req,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
// Wait, the type for context should be the return type of createContext.

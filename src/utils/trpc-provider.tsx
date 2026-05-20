"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "@/server/root";
import React, { useState } from "react";

export const trpc = createTRPCReact<AppRouter>();

export function TrpcProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <trpc.Provider
        config={{
          links: [
            httpBatchLink({
              url: "/api/trpc",
            }),
          ],
        }}
      >
        {children}
      </trpc.Provider>
    </QueryClientProvider>
  );
}

"use client";
import { SessionProvider } from "next-auth/react";
import { TrpcProvider } from "@/utils/trpc-provider";
import React from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <TrpcProvider>
        {children}
      </TrpcProvider>
    </SessionProvider>
  );
}

"use client";
import { CartProvider } from "@/context/cartContext";
import { ConvexProvider, ConvexReactClient } from "convex/react";
const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ConvexProvider client={convex}>
      <CartProvider>
        {children}
      </CartProvider>
    </ConvexProvider>
  );
}

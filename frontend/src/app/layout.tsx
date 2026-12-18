import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "CartIQ | AI Commerce Intelligence",
  description:
    "CartIQ helps analyze shopping behavior, estimate purchase intention, and explore ethical e-commerce conversion opportunities.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

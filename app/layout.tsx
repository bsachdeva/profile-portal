import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Profile Portal",
  description: "A Next.js MERN profile management app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

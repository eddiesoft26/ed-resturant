import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

// This helps Next.js optimize the page title and SEO
export const metadata: Metadata = {
  title: "ED-Restaurant | Luxury Nigerian Cuisine",
  description: "Experience the extraordinary with our signature dishes.",
};

// src/app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script src="https://js.paystack.co/v1/inline.js" async></script>
      </head>
      <body className="antialiased bg-restaurant-bg text-restaurant-text">
        <Navbar />
        {children}
      </body>
    </html>
  );
}

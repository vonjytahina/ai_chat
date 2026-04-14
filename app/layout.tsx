import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'

const font = Inter({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "Ai Chat Application",
  description: "A Simple Ai Chat Application built with Next.js and OpenRouter API",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className={`antialiased ${font.className} bg-[#0a0f2c]`}>
        <ClerkProvider>
          {children}
        </ClerkProvider>
      </body>

    </html>
  );
}

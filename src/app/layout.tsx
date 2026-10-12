import type { Metadata } from "next";
import { Archivo_Black, Space_Mono } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo-black",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ARCADE SYSTEMS // DEVELOPER PORTFOLIO",
  description: "Systems engineer and game developer portfolio. Next.js, Unity 3D, Godot 2D, and Hackathon winner architectures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivoBlack.variable} ${spaceMono.variable}`}>
      <body className="min-h-screen bg-[#f4f4f0] text-[#111111] font-arcade-mono rounded-none">
        {children}
      </body>
    </html>
  );
}

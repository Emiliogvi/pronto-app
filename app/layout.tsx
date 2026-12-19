import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import NavInferior from "@/components/NavInferior";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PRonto",
  description: "Registra tus entrenos y rompe tus récords",
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <main className="mx-auto max-w-md px-4 pt-6 pb-28">{children}</main>
        <NavInferior />
      </body>
    </html>
  );
}
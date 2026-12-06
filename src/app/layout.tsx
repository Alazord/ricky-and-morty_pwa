import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ServiceWorkerRegister } from "@/components/service-worker-register";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Rick and Morty Explorer",
    template: "%s | Rick and Morty Explorer",
  },
  description: "Browse every Rick and Morty character and episode, online or offline.",
  applicationName: "Rick and Morty Explorer",
  appleWebApp: { capable: true, title: "R & M", statusBarStyle: "black-translucent" },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icons/logo192.png", sizes: "192x192", type: "image/png" }],
    apple: "/icons/logo192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f1419",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh">
        <SiteHeader />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import SWRegister from "./sw-register";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next PWA Demo",
  description: "my first next js pwa",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SWRegister />
        {children}
      </body>
    </html>
  );
}

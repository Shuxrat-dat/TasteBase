import type { Metadata } from "next";
import { IBM_Plex_Sans, Literata } from "next/font/google";
import type { ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import { APP_DESCRIPTION, APP_NAME } from "@/constants";
import { AppProviders } from "@/providers";

import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
});

const literata = Literata({
  subsets: ["latin", "cyrillic"],
  variable: "--font-literata",
});

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} — рецепты`,
    template: `%s · ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${plex.variable} ${literata.variable} font-sans`}>
        <AppProviders>
          {children}
          <Toaster richColors position="bottom-right" />
        </AppProviders>
      </body>
    </html>
  );
}

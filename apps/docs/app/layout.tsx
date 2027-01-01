import { AppearanceProvider } from "@/components/appearance";
import { appearanceScript } from "@/lib/appearance";
import "./globals.css";
import { ToastProvider } from "@durnir/rushui";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

export const metadata = { icons: { icon: "/rushui.svg" } };

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#091611" },
  ],
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a constant script, run before paint */}
        <script dangerouslySetInnerHTML={{ __html: appearanceScript }} />
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <AppearanceProvider>
            <ToastProvider>{children}</ToastProvider>
          </AppearanceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

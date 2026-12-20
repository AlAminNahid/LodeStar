import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppShell } from "@/components/layout/app-shell";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { roadmaps } from "@/data";
import { summarise } from "@/lib/roadmap";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Lodestar · Know exactly what to study next",
    template: "%s · Lodestar",
  },
  description:
    "A developer roadmap with easy, beginner-friendly notes: every topic and practice problem in the right order, plus progress tracking, all in one place.",
  applicationName: "Lodestar",
  openGraph: {
    title: "Lodestar",
    description: "Know exactly what to study next.",
    siteName: "Lodestar",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f7" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1c1f" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AppShell summaries={roadmaps.map(summarise)}>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}

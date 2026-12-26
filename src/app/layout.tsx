import { MotionProvider } from "@/components/motion-provider";
import { LinkAnalytics } from "@/components/link-analytics";
import Navbar from "@/components/navbar";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { GoogleAnalytics } from "@next/third-parties/google";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name} — ${DATA.role}`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  keywords: [
    DATA.name,
    "Aravind Govindhasamy Portfolio",
    "Full Stack Developer",
    "IoT Platform Developer",
    "FastAPI Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Python Developer",
    "MQTT",
    "RFID Systems",
    "ERPNext",
    "PostgreSQL",
    "Coimbatore Developer",
    "Tamil Nadu Software Engineer",
    "Semicon Media",
    "Circuit Digest Cloud",
  ],
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${DATA.name} — ${DATA.role}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${DATA.url}/og.png`,
        width: 1200,
        height: 630,
        alt: `${DATA.name} — ${DATA.role}`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name} — ${DATA.role}`,
    description: DATA.description,
    card: "summary_large_image",
    images: [`${DATA.url}/og.png`],
    creator: "@aravindapg06",
  },
  verification: {
    google: "",
    yandex: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://analytics.google.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://analytics.google.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          geist.variable,
          geistMono.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <MotionProvider>
          <TooltipProvider delayDuration={0}>
            <div className="absolute inset-0 top-0 left-0 right-0 h-[100px] overflow-hidden z-0">
              <FlickeringGrid
                className="h-full w-full"
                squareSize={2}
                gridGap={2}
                style={{
                  maskImage: "linear-gradient(to bottom, black, transparent)",
                  WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
                }}
              />
            </div>
            <SiteHeader />
            <div className="relative z-10 max-w-2xl mx-auto pt-10 pb-16 sm:pt-16 sm:pb-20 px-6">
              {children}
            </div>
            <SiteFooter />
            <Navbar />
          </TooltipProvider>
          </MotionProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && (process.env.NEXT_PUBLIC_GA_ID || "G-35LGEDHBKB") && (
          <>
            <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "G-35LGEDHBKB"} />
            <LinkAnalytics />
          </>
        )}
      </body>
    </html>
  );
}

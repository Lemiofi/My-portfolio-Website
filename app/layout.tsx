import type { Metadata, Viewport } from "next";
import { Inter, Syne, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import MotionProvider from "@/components/MotionProvider";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import FloatingCreatures from "@/components/FloatingCreatures";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#f4f4f7" },
  ],
};

export const metadata: Metadata = {
  title:
    "Lemiofi Chalchisa (Leroy) — Software Engineering Student, Digital Marketer & Content Creator",
  description:
    "Interactive 3D portfolio of Lemiofi Chalchisa (Leroy) — Software Engineering Student, Digital Marketer, Content Creator, and Co-Founder & CEO of LIQ Solutions. Exploring the intersection of technology, creativity, and entrepreneurship.",
  keywords: [
    "Lemiofi Chalchisa",
    "Leroy",
    "Software Engineering Student",
    "Digital Marketer",
    "Content Creator",
    "LIQ Solutions",
    "3D Portfolio",
    "Creative Developer",
  ],
  authors: [{ name: "Lemiofi Chalchisa" }],
  creator: "Lemiofi Chalchisa",
  openGraph: {
    title:
      "Lemiofi Chalchisa — Software Engineering Student, Digital Marketer & Content Creator",
    description:
      "Building Ideas. Creating Experiences. Exploring the intersection of technology, creativity, digital marketing, and entrepreneurship.",
    url: "https://lemiofichalchisa.vercel.app",
    siteName: "Lemiofi Chalchisa Portfolio",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${inter.variable} ${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#f4f4f7] dark:bg-[#050505] text-zinc-950 dark:text-white antialiased">
        <ThemeProvider>
          <MotionProvider>
            <Preloader />
            <FloatingCreatures />
            <CustomCursor />
            {children}
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

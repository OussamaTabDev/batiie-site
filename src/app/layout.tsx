import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Inter, Space_Grotesk, Noto_Sans_Arabic } from "next/font/google";
import { dict, type Lang } from "@/lib/i18n";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic-n",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  // Match the page language (same cookie the layout renders with) so
  // crawlers and link previews get the right title/description/OG image.
  const store = await cookies();
  const lang: Lang = store.get("batiie-lang")?.value === "ar" ? "ar" : "en";
  const m = dict[lang].meta;

  return {
    metadataBase: new URL("https://batiie.app"),
    title: {
      default: m.title,
      template: "%s · batiie",
    },
    description: m.description,
    keywords: [
      "batiie",
      "download manager",
      "windows",
      "linux",
      "multi-connection downloads",
      "pause and resume",
      "browser integration",
      "video downloader",
      "privacy",
    ],
    applicationName: "batiie",
    authors: [{ name: "batiie" }],
    openGraph: {
      title: m.title,
      description: m.description,
      url: "/",
      siteName: "batiie",
      type: "website",
      images: [
        {
          url: lang === "ar" ? "/og-ar.png" : "/og.png",
          width: 1200,
          height: 630,
          alt: "batiie — the snail built for speed",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: [lang === "ar" ? "/og-ar.png" : "/og.png"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#05070e",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The chosen language is stored in a cookie so the very first server render
  // already carries the right lang/dir (no direction flash on reload).
  const store = await cookies();
  const lang = store.get("batiie-lang")?.value === "ar" ? "ar" : "en";

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="dark"
      suppressHydrationWarning
    >
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${notoArabic.variable} antialiased bg-background text-foreground font-sans`}
      >
        {children}
      </body>
    </html>
  );
}

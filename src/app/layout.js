import "./globals.css";
import { IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import { AppShell } from "@/components";
import { siteConfig } from "@/config/site";
import { serializeJsonLd, toAbsoluteUrl } from "@/lib/seo";

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author, url: toAbsoluteUrl("/about") }],
  creator: siteConfig.author,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.authorAvatar,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.authorAvatar],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  alternateName: ["8m2blog", siteConfig.author],
  url: siteConfig.url,
  description: siteConfig.description,
  inLanguage: "zh-CN",
  author: {
    "@type": "Person",
    name: siteConfig.author,
    url: toAbsoluteUrl("/about"),
  },
};

export default function RootLayout({ children }) {
  const themeScript = `
    (function() {
      try {
        const savedTheme = localStorage.getItem('${siteConfig.themeStorageKey}');
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        const currentTheme = savedTheme || systemTheme;
        document.documentElement.setAttribute('data-theme', currentTheme);
      } catch (e) {
        console.error(e);
      }
    })()
  `;

  return (
    <html
      lang="zh-CN"
      className={ibmPlexMono.variable}
      suppressHydrationWarning
    >
      <body id="top">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
        />
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

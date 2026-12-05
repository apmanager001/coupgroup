import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { IBM_Plex_Mono, Manrope, Space_Grotesk } from "next/font/google";
import {
  allProjects,
  getSiteUrl,
  siteAuthor,
  siteSeo,
} from "@/app/lib/site-content";
import "./globals.css";

const displayFont = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const bodyFont = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl = getSiteUrl();
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;
const bingSiteVerification = process.env.BING_SITE_VERIFICATION;

const umamiScriptUrl = "https://www.umami.coupgroup.com/stats.js";
const umamiWebsiteId = "f556b748-b8ea-4674-9d63-25276a48c52d";
// Umami only records visits on these hostnames, so localhost is ignored.
const umamiDomains = "coupgroup.com,www.coupgroup.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteSeo.title,
    template: `%s | ${siteAuthor.name}`,
  },
  description: siteSeo.description,
  applicationName: siteSeo.siteName,
  authors: [{ name: siteAuthor.name, url: siteAuthor.personalSite }],
  creator: siteAuthor.name,
  publisher: siteAuthor.name,
  category: "technology",
  keywords: [
    "Robert Foley",
    "Robert Foley web developer",
    "web developer",
    "full stack web developer",
    "Next.js developer",
    "React developer",
    "web developer portfolio",
    "coupgroup",
    "Coup Group",
    ...allProjects.map((project) => project.name),
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: siteAuthor.firstName,
    lastName: siteAuthor.lastName,
    url: "/",
    siteName: siteSeo.siteName,
    title: siteSeo.title,
    description: siteSeo.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteSeo.title,
    description: siteSeo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
    ...(bingSiteVerification
      ? { other: { "msvalidate.01": bingSiteVerification } }
      : {}),
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff7ef" },
    { media: "(prefers-color-scheme: dark)", color: "#07111f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <Script
          src={umamiScriptUrl}
          data-website-id={umamiWebsiteId}
          data-domains={umamiDomains}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

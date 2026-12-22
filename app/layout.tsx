import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";
import { profile, siteUrl } from "@/lib/data";
import CommandPalette from "@/components/CommandPalette";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} | ${profile.role}`,
  description: profile.tagline,
  keywords: [
    "AI engineer",
    "machine learning",
    "deep learning",
    "agentic AI",
    "GenAI",
    "LLM",
    "RAG",
    "computer vision",
    "portfolio",
    profile.name,
  ],
  authors: [{ name: profile.name, url: profile.github }],
  icons: {
    icon: { url: "/favicon.svg?v=2", type: "image/svg+xml", sizes: "any" },
    apple: { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
  openGraph: {
    title: `${profile.name} - ${profile.role}`,
    description: profile.tagline,
    type: "website",
    url: siteUrl,
    siteName: `${profile.name} - Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} - ${profile.role}`,
    description: profile.tagline,
    creator: "@Wydoinn_",
  },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  address: { "@type": "PostalAddress", addressLocality: profile.location },
  sameAs: [profile.github, profile.kaggle, profile.x],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="relative bg-bg text-ink font-sans antialiased selection:bg-amber selection:text-bg">
        <CommandPalette />
        {children}
      </body>
    </html>
  );
}

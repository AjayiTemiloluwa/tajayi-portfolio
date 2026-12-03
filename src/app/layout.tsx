import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollRipples } from "@/components/ui/ScrollRipples";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { TouchFx } from "@/components/ui/TouchFx";
import { TextFx } from "@/components/ui/TextFx";
import ScrollEffects from "@/components/ui/ScrollEffects";
import { profile } from "@/data/resume";
import "./globals.css";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const display = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const siteTitle = `${profile.name} — AI, Energy & Finance`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: siteTitle, template: `%s — ${profile.name}` },
  description: profile.statement,
  keywords: [
    "Temiloluwa Ajayi",
    "Climate Fintech",
    "Sustainable Energy",
    "AI",
    "Energy Transition",
    "Well Control",
    "Machine Learning",
    "SPE",
    "Financial Engineering",
    "Gas Flaring",
    "Lagos",
    "Portfolio",
  ],
  openGraph: {
    title: siteTitle,
    description: profile.statement,
    type: "website",
    siteName: profile.name,
    locale: "en_NG",
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#12120f" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})()`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  url: profile.siteUrl,
  sameAs: [profile.github, profile.linkedin],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "University of Ibadan" },
    { "@type": "CollegeOrUniversity", name: "WorldQuant University" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-paper font-sans text-fg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <CursorGlow />
        <ScrollRipples />
        <SmoothScroll />
        <TouchFx />
        <TextFx />
        <ScrollEffects />
        {children}
      </body>
    </html>
  );
}
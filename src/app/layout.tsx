import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, Geist, Geist_Mono } from "next/font/google";
import { STUDIO } from "@/content/kb";
import { site } from "@/lib/site";
import { Analytics } from "@/components/Analytics";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ClientEffects } from "@/components/ClientEffects";
import { Receptionist } from "@/components/Receptionist";
import { MobileBookBar } from "@/components/MobileBookBar";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap", weight: ["600", "700"] });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", preload: false, style: "italic", weight: "400" });
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap", preload: false, weight: ["400", "500"] });

export const viewport: Viewport = { themeColor: "#0e0d0d", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${STUDIO.name}: websites, stores, apps and AI that pay for themselves`, template: `%s · ${STUDIO.name}` },
  description: STUDIO.oneLiner,
  applicationName: STUDIO.name,
  openGraph: { type: "website", siteName: STUDIO.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

/** Adds `.js` before first paint so reveal targets can start hidden. If the app hasn't booted in 2.5 s, show everything. */
const boot = `(function(d){d.documentElement.classList.add('js');setTimeout(function(){if(!window.__fx)d.documentElement.classList.remove('js')},2500)})(document)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a href="#main" className="sr-only-focusable btn btn-cream fixed left-3 top-3 z-[100]">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Receptionist />
        <MobileBookBar />
        <ClientEffects />
        <Analytics />
      </body>
    </html>
  );
}

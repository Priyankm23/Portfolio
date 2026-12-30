import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { GeistPixelGrid } from "geist/font/pixel";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource/redaction-35/400.css";
import "@fontsource/redaction-35/400-italic.css";
import "@fontsource/redaction-50/400-italic.css";
import "@fontsource/redaction-50/700-italic.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SoundProvider } from "@/components/sound-provider";
import { LenisProvider } from "@/components/lenis-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.name} — Backend Engineer`,
  description:
    "Backend developer and open-source contributor. Python Intern in Mobility at Amnex Infotechnologies Pvt. Ltd.",
  icons: {
    icon: "/spidey-favicon.jpg",
    shortcut: "/spidey-favicon.jpg",
    apple: "/spidey-favicon.jpg",
  },
  openGraph: {
    title: `${PROFILE.name} — Backend Engineer`,
    description:
      "Backend developer and open-source contributor (KDE, GNOME Maps). Python Intern at Amnex Infotechnologies Pvt. Ltd.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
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
      className={`${dmSans.variable} ${plusJakarta.variable} ${GeistPixelGrid.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="portfolio-theme-v2"
          disableTransitionOnChange
        >
          <SoundProvider>
            <LenisProvider>
              {/* Full-viewport aspect framing (keeps bust naturally on the right as in wide view) masked cleanly by solid outer margin wings */}
              <div
                aria-hidden="true"
                className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
              >
                <img
                  src="/bg-bust.jpg"
                  alt=""
                  className="w-full h-full object-cover object-[67%_15%] sm:object-right-top transition-all duration-300"
                  style={{
                    opacity: "var(--bg-art-opacity)",
                    filter: "var(--bg-art-filter)",
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "var(--bg-art-overlay)" }}
                />
                {/* Solid theme wings cover margins outside the centered 840px rails */}
                <div className="absolute inset-0 grid grid-cols-[minmax(8px,1fr)_minmax(0,840px)_minmax(8px,1fr)] sm:grid-cols-[minmax(16px,1fr)_minmax(0,840px)_minmax(16px,1fr)]">
                  <div className="bg-[var(--bg)]" />
                  <div />
                  <div className="bg-[var(--bg)]" />
                </div>
              </div>

              <div className="relative z-10 max-w-screen overflow-x-clip px-2 sm:px-4 flex-1 flex flex-col">
                <SiteHeader />
                <main className="flex-1 w-full flex flex-col">
                  {children}
                  <div
                    aria-hidden="true"
                    className="flex-1 w-full mx-auto max-w-[840px] border-x border-[var(--edge)]"
                  />
                </main>
                <SiteFooter />
              </div>
            </LenisProvider>
          </SoundProvider>
        </ThemeProvider>
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}

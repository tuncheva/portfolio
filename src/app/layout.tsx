import type { Metadata } from "next";
import { Manrope, Space_Mono, Unbounded } from "next/font/google";
import "./globals.css";
import { ExperienceProvider } from "@/components/providers/ExperienceProvider";
import { WarpTransitionProvider } from "@/components/providers/WarpTransitionProvider";
import CosmicBackground from "@/components/cosmic/CosmicBackground";
import StarCursor from "@/components/cosmic/StarCursor";
import Preloader from "@/components/cosmic/Preloader";
import { site } from "@/data/site";

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: `${site.name}, ${site.role.toLowerCase()} at ${site.company} in ${site.location}. A cosmic journey through projects in computer vision, data, and the web.`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${unbounded.variable} ${manrope.variable} ${spaceMono.variable}`}
    >
      <body className="bg-void text-stardust antialiased">
        <ExperienceProvider>
          <WarpTransitionProvider>
            <Preloader />
            <CosmicBackground />
            <StarCursor />
            <div className="relative z-10">{children}</div>
          </WarpTransitionProvider>
        </ExperienceProvider>
      </body>
    </html>
  );
}

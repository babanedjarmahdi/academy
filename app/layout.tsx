import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import { AcademyProvider } from "@/context/academy-provider";
import { SyncProvider } from "@/context/sync-provider";
import { ThemeProvider } from "@/context/theme-provider";
import { TrackProvider } from "@/context/track-provider";
import { ToastViewport } from "@/components/shared/toast-viewport";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const heading = Manrope({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nexus",
  description:
    "From zero to expert across backend engineering and AI/ML — hands-on curricula with projects, XP, and achievements.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${heading.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("nexus:theme");var v=localStorage.getItem("nexus:theme-variant");var d=t?t==="dark":true;var el=document.documentElement;el.dataset.theme=v==="minimal"?"minimal":"modern";el.classList.toggle("dark",d);el.classList.toggle("light",!d);}catch(e){document.documentElement.classList.add("dark");document.documentElement.dataset.theme="modern";}})();`,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <AcademyProvider>
            <TrackProvider>
              <SyncProvider>
                {children}
                <ToastViewport />
              </SyncProvider>
            </TrackProvider>
          </AcademyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

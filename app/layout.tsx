import type React from "react"
import type { Metadata } from "next"
import { IBM_Plex_Mono, Instrument_Sans, Phudu } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import Preloader from "@/components/preloader"
import TubesBackground from "@/components/tubes-background"
import { cms } from "@/lib/cms"

const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" })
const phudu = Phudu({ subsets: ["latin"], variable: "--font-phudu", display: "swap", weight: ["400", "500", "600", "700"] })
const plex = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-plex", weight: ["400", "600"], display: "swap" })

export async function generateMetadata(): Promise<Metadata> {
  const hero = await cms.getEntry("hero", "home")
  if (!hero) throw new Error("Hero content is missing")
  return { title: `Victor Kamau — ${hero.data.role}`, description: hero.data.seoDescription }
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const hero = await cms.getEntry("hero", "home")
  if (!hero) throw new Error("Hero content is missing")
  return (
    <html lang="en" suppressHydrationWarning className={`${instrument.variable} ${phudu.variable} ${plex.variable}`}>
      <body suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="relative isolate min-h-screen bg-background text-foreground">
            <TubesBackground />
            <Preloader role={hero.data.role} />
            <Header />
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

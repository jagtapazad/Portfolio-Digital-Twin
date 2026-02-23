import type { Metadata } from "next"
import { Syne, DM_Sans } from "next/font/google"
import "./globals.css"

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
})

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Azad Jagtap — AI/ML Product Manager",
  description: "Cinematic portfolio of Azad Jagtap — AI/ML PM at Meesho, UC Berkeley MIMS, GovernAIce. 210M users. $13M NMV uplift. Scroll through my journey.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${syne.variable} ${dmSans.variable} antialiased`}
        style={{ fontFamily: "var(--font-dm-sans, sans-serif)", margin: 0, padding: 0, overflowX: "hidden" }}
      >
        {children}
      </body>
    </html>
  )
}

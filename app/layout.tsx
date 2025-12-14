import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ChatGPT Clone - AI Assistant",
  description: "AI-powered chat assistant with spreadsheet integration",
  generator: "chatgpt-clone",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`font-sans antialiased h-full min-h-screen white-animated animate-[rainbow_18s_linear_infinite]`}>
        <div className="motion-bg white">
          <span className="blob green"></span>
          <span className="blob red"></span>
          <span className="blob blue"></span>
        </div>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

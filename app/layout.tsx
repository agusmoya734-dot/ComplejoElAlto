import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import { Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { Suspense } from "react"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Complejo El Alto - Cabañas en las Sierras",
  description: "Descansá en la tranquilidad de las sierras. Cabañas totalmente equipadas con todos los servicios.",
  keywords: "cabañas, sierras, alojamiento, turismo, naturaleza, descanso",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${montserrat.variable} ${playfair.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
          {children}
          <Footer />
          <WhatsAppFloat />
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}

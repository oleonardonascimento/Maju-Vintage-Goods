import React from "react"
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Maju Vintage Goods — Histórias que mudam de casa',
  description: 'Garagens com curadoria em Brasília. Reserve peças com história pelo WhatsApp ou solicite a avaliação da sua casa.',
  openGraph: {
    title: 'Maju Vintage Goods — Histórias que mudam de casa',
    description: 'Garagens com curadoria em Brasília. Pré-venda por reserva no WhatsApp e avaliação completa da sua casa.',
    type: 'website',
    locale: 'pt_BR',
  },
  icons: { icon: '/icon.svg' },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}

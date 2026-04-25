import React from 'react'
import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { AntdProvider } from '@/components/AntdProvider'
import { ClientSessionProvider } from '@/components/ClientSessionProvider'
import { FooterView } from '@/components/FooterView'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { getThemePreset, type ThemePreset } from '@/lib/themes'

export const metadata: Metadata = {
  title: { default: 'PMR SMAN 1 Bungo - Palang Merah Remaja', template: '%s | PMR SMAN 1 Bungo' },
  description: 'Website resmi Ekstrakurikuler Palang Merah Remaja (PMR) SMAN 1 Muara Bungo. Pusat informasi kegiatan, jadwal, materi Kepalangmerahan dan UKS, serta interaksi anggota.',
  keywords: ['PMR SMAN 1 Bungo', 'Palang Merah Remaja', 'PMR Wira', 'Muara Bungo', 'Ekstrakurikuler PMR', 'Materi PMR Wira', 'UKS'],
  openGraph: {
    title: 'PMR SMAN 1 Bungo',
    description: 'Portal resmi organisasi Palang Merah Remaja SMAN 1 Muara Bungo. Bergabung dan kembangkan jiwa kesukarelawanan.',
    siteName: 'PMR SMAN 1 Bungo',
    locale: 'id_ID',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const dynamic = 'force-dynamic'

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  let logoUrl: string | null = null
  let websiteName = 'PMR SMAN 1'
  let footerText = 'PMR SMAN 1 Muara Bungo. All Rights Reserved.'
  let footerLinks: { label: string; url: string }[] = []
  let sosmed: { platform: string; url: string }[] = []
  let themePreset: ThemePreset = getThemePreset('merah-klasik')

  try {
    const payload = await getPayload({ config: configPromise })
    const settings = await payload.findGlobal({ slug: 'settings' })
    if (settings.logoUtama && typeof settings.logoUtama === 'object') logoUrl = (settings.logoUtama as any).url
    if (settings.namaWebsite) websiteName = settings.namaWebsite
    if (settings.footerText) footerText = settings.footerText
    if (settings.footerLinks && Array.isArray(settings.footerLinks)) footerLinks = settings.footerLinks as any[]
    if (settings.sosmed && Array.isArray(settings.sosmed)) sosmed = settings.sosmed as any[]
    if (settings.tema) themePreset = getThemePreset(settings.tema)
  } catch (err) {}

  return (
    <html lang="id">
      <body>
        <ClientSessionProvider>
          <AntdProvider themePreset={themePreset}>
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Navbar
                logoUrl={logoUrl}
                websiteName={websiteName}
                headerBg={themePreset.headerBg}
                headerText={themePreset.headerText}
              />
              <main style={{ flex: 1, backgroundColor: themePreset.bodyBg }}>
                {children}
              </main>
              <FooterView
                text={footerText}
                links={footerLinks}
                sosmed={sosmed}
                footerBg={themePreset.footerBg}
                footerText={themePreset.footerText}
                accentColor={themePreset.accentColor}
              />
            </div>
          </AntdProvider>
        </ClientSessionProvider>
      </body>
    </html>
  )
}

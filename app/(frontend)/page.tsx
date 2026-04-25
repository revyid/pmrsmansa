import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { DashboardView } from '@/components/DashboardView'
import { getThemePreset } from '@/lib/themes'

export default async function HomePage() {
  let latestMateriPmr: any[] = []
  let latestKegiatan: any[] = []
  let themePreset = getThemePreset('merah-klasik')
  let heroConfig = {
    tagline: 'Palang Merah Remaja',
    title: 'PMR SMAN 1 Muara Bungo',
    highlight: 'PMR',
    description: 'Organisasi kemanusiaan tingkat sekolah. Belajar pertolongan pertama, kesehatan, dan pengabdian masyarakat.',
  }

  try {
    const payload = await getPayload({ config: configPromise })
    const settings = await payload.findGlobal({ slug: 'settings' })
    if (settings.tema) themePreset = getThemePreset(settings.tema)
    if (settings.heroTagline) heroConfig.tagline = settings.heroTagline
    if (settings.heroTitle) heroConfig.title = settings.heroTitle
    if (settings.heroHighlight) heroConfig.highlight = settings.heroHighlight
    if (settings.heroDescription) heroConfig.description = settings.heroDescription

    const materi = await payload.find({
      collection: 'materi-pmr',
      where: { status: { equals: 'published' } },
      sort: '-publishedDate', limit: 4, depth: 1,
    })
    latestMateriPmr = materi.docs

    const kegiatan = await payload.find({
      collection: 'kegiatan',
      where: { status: { equals: 'published' } },
      sort: '-tanggal', limit: 10, depth: 1,
    })
    latestKegiatan = kegiatan.docs
  } catch (e) {}

  return (
    <DashboardView
      latestMateriPmr={JSON.parse(JSON.stringify(latestMateriPmr))}
      latestKegiatan={JSON.parse(JSON.stringify(latestKegiatan))}
      heroConfig={heroConfig}
      accentColor={themePreset.accentColor}
      themeStyle={JSON.parse(JSON.stringify(themePreset.style))}
    />
  )
}

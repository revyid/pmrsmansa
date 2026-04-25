import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { KegiatanView } from '@/components/KegiatanView'
import { getThemePreset } from '@/lib/themes'

export const metadata = { title: 'Kegiatan' }

export default async function KegiatanPage() {
  let kegiatan: any[] = []
  let accentColor = '#C41E3A'

  try {
    const payload = await getPayload({ config: configPromise })
    const settings = await payload.findGlobal({ slug: 'settings' })
    if (settings.tema) accentColor = getThemePreset(settings.tema).accentColor

    const result = await payload.find({
      collection: 'kegiatan',
      where: { status: { equals: 'published' } },
      sort: '-tanggal', limit: 50, depth: 1,
    })
    kegiatan = result.docs
  } catch (e) {}

  return <KegiatanView kegiatan={JSON.parse(JSON.stringify(kegiatan))} accentColor={accentColor} />
}

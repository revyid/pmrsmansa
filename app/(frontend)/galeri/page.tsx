import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { GaleriView } from '@/components/GaleriView'
import { getThemePreset } from '@/lib/themes'

export const metadata = { title: 'Galeri Foto' }

export default async function GaleriPage() {
  let albums: any[] = []
  let accentColor = '#C41E3A'

  try {
    const payload = await getPayload({ config: configPromise })
    const settings = await payload.findGlobal({ slug: 'settings' })
    if (settings.tema) accentColor = getThemePreset(settings.tema).accentColor

    const result = await payload.find({
      collection: 'gallery',
      where: { status: { equals: 'published' } },
      sort: '-tanggal', limit: 50, depth: 2,
    })
    albums = result.docs
  } catch (e) {}

  return <GaleriView albums={JSON.parse(JSON.stringify(albums))} accentColor={accentColor} />
}

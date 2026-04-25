import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { JadwalView } from '@/components/JadwalView'
import { getThemePreset } from '@/lib/themes'

export const metadata = { title: 'Jadwal Kegiatan' }

export default async function JadwalPage() {
  let jadwal: any[] = []
  let accentColor = '#C41E3A'

  try {
    const payload = await getPayload({ config: configPromise })
    const settings = await payload.findGlobal({ slug: 'settings' })
    if (settings.tema) accentColor = getThemePreset(settings.tema).accentColor

    const result = await payload.find({
      collection: 'jadwal',
      sort: 'tanggal', limit: 100,
    })
    jadwal = result.docs
  } catch (e) {}

  return <JadwalView jadwal={JSON.parse(JSON.stringify(jadwal))} accentColor={accentColor} />
}

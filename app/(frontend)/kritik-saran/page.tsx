import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { KritikSaranView } from '@/components/KritikSaranView'
import { getThemePreset } from '@/lib/themes'

export const metadata = { title: 'Kritik & Saran' }

export default async function KritikSaranPage() {
  let existing: any[] = []
  let accentColor = '#C41E3A'

  try {
    const payload = await getPayload({ config: configPromise })
    const settings = await payload.findGlobal({ slug: 'settings' })
    if (settings.tema) accentColor = getThemePreset(settings.tema).accentColor

    // Show recent feedback that has been replied
    const result = await payload.find({
      collection: 'kritik-saran',
      where: { status: { equals: 'dibalas' } },
      sort: '-createdAt', limit: 10,
    })
    existing = result.docs
  } catch (e) {}

  return <KritikSaranView existing={JSON.parse(JSON.stringify(existing))} accentColor={accentColor} />
}

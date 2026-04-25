import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { Metadata } from 'next'
import { AnggotaView } from '@/components/AnggotaView'
import { getThemePreset } from '@/lib/themes'

export const metadata: Metadata = { title: 'Direktori Anggota' }

export default async function AnggotaPage() {
  let members: any[] = []
  let themeStyle = getThemePreset('merah-klasik').style
  let accentColor = '#C41E3A'

  try {
    const payload = await getPayload({ config: configPromise })
    
    const settings = await payload.findGlobal({ slug: 'settings' })
    if (settings.tema) {
      const preset = getThemePreset(settings.tema)
      themeStyle = preset.style
      accentColor = preset.accentColor
    }

    const result = await payload.find({ collection: 'members', limit: 100, sort: 'name', depth: 1 })
    members = result.docs
  } catch (e) {}

  return (
    <AnggotaView
      members={JSON.parse(JSON.stringify(members))}
      themeStyle={JSON.parse(JSON.stringify(themeStyle))}
      accentColor={accentColor}
    />
  )
}

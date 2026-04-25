import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { StrukturView } from '@/components/StrukturView'
import { getThemePreset } from '@/lib/themes'

export const metadata = { title: 'Struktur Organisasi' }

export default async function StrukturPage() {
  let struktur: any[] = []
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

    const result = await payload.find({ collection: 'struktur', limit: 50, depth: 2 })
    struktur = result.docs.sort((a: any, b: any) => {
      const hA = (a.jabatan && typeof a.jabatan === 'object') ? (a.jabatan.hirarki ?? 99) : 99
      const hB = (b.jabatan && typeof b.jabatan === 'object') ? (b.jabatan.hirarki ?? 99) : 99
      return hA - hB
    })
  } catch (e) {}

  return (
    <StrukturView
      struktur={JSON.parse(JSON.stringify(struktur))}
      themeStyle={JSON.parse(JSON.stringify(themeStyle))}
      accentColor={accentColor}
    />
  )
}

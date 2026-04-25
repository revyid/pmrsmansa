import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { Metadata } from 'next'
import { MateriListView } from '@/components/MateriListView'
import { getThemePreset } from '@/lib/themes'

export const metadata: Metadata = { title: 'Materi PMR' }

export default async function MateriPMRPage() {
  let materiList: any[] = []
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
    const result = await payload.find({
      collection: 'materi-pmr',
      where: { status: { equals: 'published' } },
      sort: '-publishedDate', limit: 50, depth: 1,
    })
    materiList = result.docs
  } catch (e) {}

  return <MateriListView materiList={JSON.parse(JSON.stringify(materiList))} type="pmr" themeStyle={JSON.parse(JSON.stringify(themeStyle))} accentColor={accentColor} />
}

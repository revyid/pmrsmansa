import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MateriDetailView } from '@/components/MateriDetailView'
import { getThemePreset } from '@/lib/themes'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  try {
    const payload = await getPayload({ config: configPromise })
    const result = await payload.find({ collection: 'materi-uks', where: { slug: { equals: slug } }, limit: 1 })
    if (result.docs.length > 0) {
      const doc = result.docs[0]
      return {
        title: doc.judul,
        description: doc.seoParams?.metaDesc || (doc.konten as string)?.substring(0, 160).replace(/[#*_]/g, ''),
      }
    }
  } catch (e) {}
  return { title: 'Materi UKS' }
}

export default async function MateriUKSDetail({ params }: Props) {
  const { slug } = await params
  let materi: any = null
  let relatedMateri: any[] = []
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

    const result = await payload.find({ collection: 'materi-uks', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
    if (result.docs.length === 0) notFound()
    materi = result.docs[0]

    const related = await payload.find({
      collection: 'materi-uks',
      where: { status: { equals: 'published' }, id: { not_equals: materi.id } },
      sort: '-publishedDate', limit: 5, depth: 1,
    })
    relatedMateri = related.docs
  } catch (e) { notFound() }

  return (
    <MateriDetailView
      materi={JSON.parse(JSON.stringify(materi))}
      relatedMateri={JSON.parse(JSON.stringify(relatedMateri))}
      type="uks"
      themeStyle={JSON.parse(JSON.stringify(themeStyle))}
      accentColor={accentColor}
    />
  )
}

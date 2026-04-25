import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { KegiatanDetailView } from '@/components/KegiatanDetailView'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  try {
    const payload = await getPayload({ config: configPromise })
    const result = await payload.find({ collection: 'kegiatan', where: { slug: { equals: slug } }, limit: 1 })
    if (result.docs.length > 0) return { title: result.docs[0].judul }
  } catch (e) {}
  return { title: 'Kegiatan' }
}

export default async function KegiatanDetailPage({ params }: Props) {
  const { slug } = await params
  let kegiatan: any = null

  try {
    const payload = await getPayload({ config: configPromise })
    const result = await payload.find({ collection: 'kegiatan', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
    if (result.docs.length === 0) notFound()
    kegiatan = result.docs[0]
  } catch (e) { notFound() }

  return <KegiatanDetailView kegiatan={JSON.parse(JSON.stringify(kegiatan))} />
}

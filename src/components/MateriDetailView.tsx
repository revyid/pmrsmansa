'use client'

import React from 'react'
import Link from 'next/link'
import { Card, Tag, Divider, Row, Col } from 'antd'
import { CalendarOutlined, UserOutlined, ArrowLeftOutlined } from '@ant-design/icons'
import { MarkdownRenderer } from '@/components/MarkdownRenderer'

interface MateriDetailViewProps {
  materi: any
  relatedMateri: any[]
  type: 'pmr' | 'uks'
  themeStyle?: any
  accentColor?: string
}

export function MateriDetailView({ materi, relatedMateri, type, themeStyle, accentColor = '#C41E3A' }: MateriDetailViewProps) {
  const penulis = materi.penulis && typeof materi.penulis === 'object' ? materi.penulis.name : null
  const videoEmbed = materi.seoParams?.videoEmbed
  const ts = themeStyle || {}

  let youtubeEmbedUrl = ''
  if (videoEmbed) {
    const match = videoEmbed.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?]+)/)
    youtubeEmbedUrl = match ? `https://www.youtube.com/embed/${match[1]}` : `https://www.youtube.com/embed/${videoEmbed}`
  }

  return (
    <div className="container page-section">
      <Link href={`/materi/${type}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '24px', color: '#666' }}>
        <ArrowLeftOutlined /> Semua Materi {type.toUpperCase()}
      </Link>

      <Row gutter={[32, 24]}>
        <Col xs={24} lg={17}>
          <Card style={{ border: ts.cardBorder, boxShadow: ts.cardShadow }}>
            {/* Header */}
            {materi.kategori && typeof materi.kategori === 'object' && (
              <Tag color={accentColor} style={{ marginBottom: '12px' }}>{materi.kategori.nama}</Tag>
            )}
            <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.5rem', margin: '0 0 16px', lineHeight: 1.3 }}>
              {materi.judul}
            </h1>
            <div style={{ display: 'flex', gap: '16px', color: '#999', fontSize: '0.88rem', flexWrap: 'wrap', marginBottom: '20px' }}>
              {penulis && <span><UserOutlined style={{ marginRight: '6px' }} />{penulis}</span>}
              {materi.publishedDate && (
                <span><CalendarOutlined style={{ marginRight: '6px' }} />
                  {new Date(materi.publishedDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              )}
            </div>

            <Divider style={{ margin: '0 0 24px' }} />

            {youtubeEmbedUrl && (
              <div style={{ marginBottom: '24px', borderRadius: '8px', overflow: 'hidden' }}>
                <iframe width="100%" height="380" src={youtubeEmbedUrl} title="Video" frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen style={{ display: 'block' }} />
              </div>
            )}

            {materi.images?.map((img: any, i: number) => {
              const imgData = typeof img.image === 'object' ? img.image : null
              if (!imgData) return null
              return (
                <figure key={i} style={{ margin: '0 0 24px' }}>
                  <img src={imgData.url} alt={imgData.alt || img.caption || ''} style={{ width: '100%', borderRadius: '8px' }} />
                  {img.caption && <figcaption style={{ textAlign: 'center', marginTop: '8px', color: '#999', fontStyle: 'italic', fontSize: '0.88rem' }}>{img.caption}</figcaption>}
                </figure>
              )
            })}

            <div className="markdown-body">
              <MarkdownRenderer content={materi.konten} />
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={7}>
          <div style={{ position: 'sticky', top: '76px' }}>
            <Card title="Artikel Terkait" size="small" style={{ marginBottom: '16px', border: ts.cardBorder }}>
              {relatedMateri.length > 0 ? (
                relatedMateri.map((m: any) => (
                  <Link key={m.id} href={`/materi/${type}/${m.slug}`}
                    style={{ display: 'block', padding: '8px 0', borderBottom: '1px solid #f5f5f5', textDecoration: 'none' }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: '0.88rem', color: '#333' }}>{m.judul}</div>
                  </Link>
                ))
              ) : (
                <div style={{ color: '#bbb', fontSize: '0.88rem' }}>Belum ada artikel lain</div>
              )}
            </Card>
            <Card title="Navigasi" size="small" style={{ border: ts.cardBorder }}>
              <Link href={`/materi/${type === 'pmr' ? 'uks' : 'pmr'}`} style={{ display: 'block', color: accentColor, marginBottom: '8px' }}>
                → Materi {type === 'pmr' ? 'UKS' : 'PMR'}
              </Link>
              <Link href="/struktur" style={{ display: 'block', color: accentColor, marginBottom: '8px' }}>→ Struktur Organisasi</Link>
              <Link href="/anggota" style={{ display: 'block', color: accentColor }}>→ Direktori Anggota</Link>
            </Card>
          </div>
        </Col>
      </Row>
    </div>
  )
}

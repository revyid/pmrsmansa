'use client'

import React from 'react'
import Link from 'next/link'
import { Card, Row, Col, Tag, Empty, Button } from 'antd'
import { CalendarOutlined, ReadOutlined, ArrowRightOutlined } from '@ant-design/icons'
import { BookOpen } from 'lucide-react'

interface MateriListViewProps {
  materiList: any[]
  type: 'pmr' | 'uks'
  themeStyle?: any
  accentColor?: string
}

export function MateriListView({ materiList, type, themeStyle, accentColor = '#C41E3A' }: MateriListViewProps) {
  const isPmr = type === 'pmr'
  const ts = themeStyle || {}

  return (
    <div className="container page-section">
      <div className="page-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <BookOpen size={32} color={accentColor} /> {isPmr ? 'Materi PMR' : 'Materi UKS'}
        </h1>
        <p>
          {isPmr
            ? 'Panduan teknis Pertolongan Pertama, Kepemimpinan, dan Siaga Bencana.'
            : 'Edukasi kesehatan umum, gizi, kebersihan lingkungan, dan kesehatan mental.'}
        </p>
      </div>

      {materiList.length > 0 ? (
        <Row gutter={[20, 20]}>
          {materiList.map((materi: any) => (
            <Col xs={24} sm={12} lg={8} key={materi.id}>
              <Link href={`/materi/${type}/${materi.slug}`} style={{ display: 'block', height: '100%' }}>
                <Card hoverable style={{ height: '100%', overflow: 'hidden', border: ts.cardBorder, boxShadow: ts.cardShadow }}
                  cover={
                    materi.thumbnail && typeof materi.thumbnail === 'object' ? (
                      <div style={{ height: '180px', overflow: 'hidden' }}>
                        <img alt={materi.judul} src={materi.thumbnail.sizes?.card?.url || materi.thumbnail.url}
                          style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                      </div>
                    ) : (
                      <div style={{ height: '180px', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ReadOutlined style={{ fontSize: '32px', color: '#ddd' }} />
                      </div>
                    )
                  }>
                  {materi.kategori && typeof materi.kategori === 'object' && (
                    <Tag color={accentColor} style={{ marginBottom: '8px', fontSize: '11px' }}>{materi.kategori.nama}</Tag>
                  )}
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1rem', margin: '0 0 8px', lineHeight: 1.35,
                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {materi.judul}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#888', margin: '0 0 12px', lineHeight: 1.5,
                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {materi.konten?.replace(/[#*_\[\]]/g, '').substring(0, 120)}
                  </p>
                  <div style={{ fontSize: '0.78rem', color: '#aaa' }}>
                    <CalendarOutlined style={{ marginRight: '4px' }} />
                    {materi.publishedDate
                      ? new Date(materi.publishedDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
                      : '—'}
                  </div>
                </Card>
              </Link>
            </Col>
          ))}
        </Row>
      ) : (
        <Card><Empty description={`Belum ada materi ${type.toUpperCase()}`} /></Card>
      )}
    </div>
  )
}

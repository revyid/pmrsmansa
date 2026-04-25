'use client'

import React from 'react'
import Link from 'next/link'
import { Card, Row, Col, Tag, Empty } from 'antd'
import { CalendarOutlined, EnvironmentOutlined, ReadOutlined } from '@ant-design/icons'
import { ClipboardList } from 'lucide-react'

interface KegiatanViewProps {
  kegiatan: any[]
  accentColor?: string
}

export function KegiatanView({ kegiatan, accentColor = '#C41E3A' }: KegiatanViewProps) {
  return (
    <div className="container page-section">
      <div className="page-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ClipboardList size={32} color={accentColor} /> Kegiatan PMR
        </h1>
        <p>Rangkaian kegiatan yang telah dan akan dilaksanakan oleh PMR SMAN 1 Bungo.</p>
      </div>

      {kegiatan.length > 0 ? (
        <Row gutter={[20, 20]}>
          {kegiatan.map(item => (
            <Col xs={24} sm={12} md={8} key={item.id}>
              <Link href={`/kegiatan/${item.slug}`} style={{ display: 'block' }}>
                <Card hoverable style={{ height: '100%', overflow: 'hidden' }}
                  cover={
                    item.thumbnail && typeof item.thumbnail === 'object' ? (
                      <div style={{ height: '180px', overflow: 'hidden' }}>
                        <img alt={item.judul} src={item.thumbnail.url}
                          style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                      </div>
                    ) : (
                      <div style={{ height: '180px', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <CalendarOutlined style={{ fontSize: '36px', color: '#ddd' }} />
                      </div>
                    )
                  }
                >
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1rem', margin: '0 0 10px', lineHeight: 1.3 }}>
                    {item.judul}
                  </h3>
                  {item.deskripsi && (
                    <p style={{ fontSize: '0.88rem', color: '#777', margin: '0 0 12px', lineHeight: 1.5,
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {item.deskripsi}
                    </p>
                  )}
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '0.82rem', color: '#999' }}>
                    {item.tanggal && (
                      <span><CalendarOutlined style={{ marginRight: '4px' }} />
                        {new Date(item.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    )}
                    {item.lokasi && (
                      <span><EnvironmentOutlined style={{ marginRight: '4px' }} />{item.lokasi}</span>
                    )}
                  </div>
                </Card>
              </Link>
            </Col>
          ))}
        </Row>
      ) : (
        <Card><Empty description="Belum ada data kegiatan" /></Card>
      )}
    </div>
  )
}

'use client'

import React, { useState } from 'react'
import { Card, Row, Col, Tag, Empty, Modal, Image } from 'antd'
import { CalendarOutlined, PictureOutlined } from '@ant-design/icons'
import { Camera } from 'lucide-react'

interface GaleriViewProps {
  albums: any[]
  accentColor?: string
}

export function GaleriView({ albums, accentColor = '#C41E3A' }: GaleriViewProps) {
  const [previewAlbum, setPreviewAlbum] = useState<any>(null)

  return (
    <div className="container page-section">
      <div className="page-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Camera size={32} color={accentColor} /> Galeri Foto
        </h1>
        <p>Dokumentasi kegiatan PMR SMAN 1 Bungo dalam gambar.</p>
      </div>

      {albums.length > 0 ? (
        <Row gutter={[20, 20]}>
          {albums.map(album => {
            const firstImg = album.images?.[0]?.image
            const imgUrl = firstImg && typeof firstImg === 'object' ? firstImg.url : null
            return (
              <Col xs={24} sm={12} md={8} key={album.id}>
                <Card
                  hoverable
                  onClick={() => setPreviewAlbum(album)}
                  style={{ overflow: 'hidden', cursor: 'pointer' }}
                  cover={imgUrl ? (
                    <div style={{ height: '200px', overflow: 'hidden' }}>
                      <img alt={album.judul} src={imgUrl}
                        style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                    </div>
                  ) : (
                    <div style={{ height: '200px', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <PictureOutlined style={{ fontSize: '40px', color: '#ccc' }} />
                    </div>
                  )}
                >
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1rem', margin: '0 0 8px' }}>
                    {album.judul}
                  </h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', color: '#999' }}>
                      <CalendarOutlined style={{ marginRight: '4px' }} />
                      {album.tanggal ? new Date(album.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                    </span>
                    <Tag color={accentColor} style={{ margin: 0 }}>
                      <PictureOutlined /> {album.images?.length || 0}
                    </Tag>
                  </div>
                  {album.kategori && (
                    <Tag style={{ marginTop: '8px' }}>{album.kategori}</Tag>
                  )}
                </Card>
              </Col>
            )
          })}
        </Row>
      ) : (
        <Card><Empty description="Belum ada album foto" /></Card>
      )}

      {/* Album preview modal */}
      <Modal
        title={previewAlbum?.judul}
        open={!!previewAlbum}
        onCancel={() => setPreviewAlbum(null)}
        footer={null}
        width={800}
      >
        {previewAlbum?.deskripsi && (
          <p style={{ color: '#666', marginBottom: '16px' }}>{previewAlbum.deskripsi}</p>
        )}
        <Image.PreviewGroup>
          <Row gutter={[8, 8]}>
            {previewAlbum?.images?.map((img: any, i: number) => {
              const imgData = typeof img.image === 'object' ? img.image : null
              if (!imgData) return null
              return (
                <Col xs={12} sm={8} key={i}>
                  <Image
                    src={imgData.url}
                    alt={img.caption || ''}
                    style={{ borderRadius: '6px', objectFit: 'cover', width: '100%', height: '140px' }}
                  />
                  {img.caption && <div style={{ fontSize: '0.75rem', color: '#999', marginTop: '4px' }}>{img.caption}</div>}
                </Col>
              )
            })}
          </Row>
        </Image.PreviewGroup>
      </Modal>
    </div>
  )
}

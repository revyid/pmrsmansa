'use client'

import React from 'react'
import Link from 'next/link'
import { Card, Tag, Divider } from 'antd'
import { CalendarOutlined, EnvironmentOutlined, ArrowLeftOutlined } from '@ant-design/icons'
import { MarkdownRenderer } from '@/components/MarkdownRenderer'

export function KegiatanDetailView({ kegiatan }: { kegiatan: any }) {
  return (
    <div className="container page-section">
      <Link href="/kegiatan" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '24px', color: '#666' }}>
        <ArrowLeftOutlined /> Kembali ke Kegiatan
      </Link>

      <Card>
        {kegiatan.thumbnail && typeof kegiatan.thumbnail === 'object' && (
          <img src={kegiatan.thumbnail.url} alt={kegiatan.judul}
            style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', marginBottom: '24px' }} />
        )}

        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.6rem', margin: '0 0 16px' }}>
          {kegiatan.judul}
        </h1>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '16px', fontSize: '0.92rem', color: '#777' }}>
          {kegiatan.tanggal && (
            <span><CalendarOutlined style={{ marginRight: '6px' }} />
              {new Date(kegiatan.tanggal).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          )}
          {kegiatan.lokasi && (
            <span><EnvironmentOutlined style={{ marginRight: '6px' }} />{kegiatan.lokasi}</span>
          )}
        </div>

        {kegiatan.deskripsi && (
          <p style={{ fontSize: '1.05rem', color: '#555', lineHeight: 1.7, margin: '0 0 24px', fontStyle: 'italic' }}>
            {kegiatan.deskripsi}
          </p>
        )}

        {kegiatan.konten && (
          <>
            <Divider />
            <div className="markdown-body">
              <MarkdownRenderer content={kegiatan.konten} />
            </div>
          </>
        )}
      </Card>
    </div>
  )
}

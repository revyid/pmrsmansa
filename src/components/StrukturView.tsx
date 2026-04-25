'use client'

import React from 'react'
import { Row, Col, Card, Avatar, Divider, Empty } from 'antd'
import { Network } from 'lucide-react'

interface StrukturViewProps {
  struktur: any[]
  themeStyle?: any
  accentColor?: string
}

export function StrukturView({ struktur, themeStyle, accentColor = '#C41E3A' }: StrukturViewProps) {
  const ts = themeStyle || {}

  const isPimpinan = (s: any) => s.jabatan && (typeof s.jabatan === 'object' ? /pembina|ketua/i.test(s.jabatan.nama) : /pembina|ketua/i.test(s.jabatan))
  const isInti = (s: any) => s.jabatan && (typeof s.jabatan === 'object' ? /wakil|sekretaris|bendahara/i.test(s.jabatan.nama) : /wakil|sekretaris|bendahara/i.test(s.jabatan))
  const isKorDiv = (s: any) => s.jabatan && (typeof s.jabatan === 'object' ? /koordinator|sie/i.test(s.jabatan.nama) : /koordinator|sie/i.test(s.jabatan))

  const pembina = struktur.filter(isPimpinan)
  const inti = struktur.filter(isInti)
  const korDiv = struktur.filter(isKorDiv)
  const lainnya = struktur.filter((s: any) => !isPimpinan(s) && !isInti(s) && !isKorDiv(s))

  const PersonCard = ({ item }: { item: any }) => {
    const name = item.anggota && typeof item.anggota === 'object' ? item.anggota.name : item.namaCustom
    const foto = item.anggota && typeof item.anggota === 'object' ? item.anggota.foto : null
    const jabatan = item.jabatan && typeof item.jabatan === 'object' ? item.jabatan.nama : String(item.jabatan || '')

    return (
      <Card hoverable size="small" style={{ textAlign: 'center', height: '100%', border: ts.cardBorder, boxShadow: ts.cardShadow }}>
        <div style={{ padding: '8px 0' }}>
          {foto && typeof foto === 'object' ? (
            <Avatar src={foto.sizes?.thumbnail?.url || foto.url} size={72} style={{ marginBottom: '12px' }} />
          ) : (
            <Avatar size={72} style={{ backgroundColor: `${accentColor}15`, color: accentColor, fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '24px', marginBottom: '12px' }}>
              {name?.charAt(0) || '?'}
            </Avatar>
          )}
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.92rem', marginBottom: '4px' }}>{name}</div>
          <div style={{ fontSize: '0.78rem', color: accentColor, fontWeight: 600 }}>{jabatan}</div>
        </div>
      </Card>
    )
  }

  const renderGroup = (label: string, items: any[]) => {
    if (items.length === 0) return null
    return (
      <div style={{ marginBottom: '36px' }}>
        <Divider style={{ borderColor: ts.dividerColor }}>{label}</Divider>
        <Row justify="center" gutter={[16, 16]}>
          {items.map((p: any) => (
            <Col xs={12} sm={8} md={6} key={p.id}><PersonCard item={p} /></Col>
          ))}
        </Row>
      </div>
    )
  }

  return (
    <div className="container page-section">
      <div className="page-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Network size={32} color={accentColor} /> Struktur Organisasi
        </h1>
        <p>Jajaran kepengurusan yang bertugas merencanakan, melaksanakan, dan mengevaluasi kegiatan PMR.</p>
      </div>

      {struktur.length > 0 ? (
        <>
          {renderGroup('PIMPINAN', pembina)}
          {renderGroup('PENGURUS INTI', inti)}
          {renderGroup('KOORDINATOR DIVISI', korDiv)}
          {lainnya.length > 0 && renderGroup('ANGGOTA', lainnya)}
        </>
      ) : (
        <Card><Empty description="Data struktur organisasi belum tersedia" /></Card>
      )}
    </div>
  )
}

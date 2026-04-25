'use client'

import React, { useState } from 'react'
import { Card, Row, Col, Input, Select, Button, message, Empty, Tag, Divider } from 'antd'
import { SendOutlined, CheckCircleOutlined } from '@ant-design/icons'
import { Inbox } from 'lucide-react'

const { TextArea } = Input

interface KritikSaranViewProps {
  existing: any[]
  accentColor?: string
}

const kategoriOptions = [
  { label: '💡 Saran', value: 'saran' },
  { label: '📝 Kritik', value: 'kritik' },
  { label: '❓ Pertanyaan', value: 'pertanyaan' },
  { label: '🙏 Apresiasi', value: 'apresiasi' },
]

export function KritikSaranView({ existing, accentColor = '#C41E3A' }: KritikSaranViewProps) {
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [kategori, setKategori] = useState('saran')
  const [pesan, setPesan] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async () => {
    if (!nama.trim() || !pesan.trim()) {
      message.warning('Isi nama dan pesan terlebih dahulu')
      return
    }
    setSending(true)
    try {
      const res = await fetch('/api/kritik-saran', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama: nama.trim(),
          email: email.trim() || undefined,
          kategori,
          pesan: pesan.trim(),
        }),
      })
      if (res.ok) {
        setSent(true)
        message.success('Terima kasih! Masukan kamu sudah terkirim.')
        setNama(''); setEmail(''); setPesan('')
      } else {
        message.error('Gagal mengirim. Coba lagi.')
      }
    } catch (e) {
      message.error('Terjadi kesalahan')
    }
    setSending(false)
  }

  return (
    <div className="container page-section">
      <div className="page-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Inbox size={32} color={accentColor} /> Kritik & Saran
        </h1>
        <p>Masukan kamu sangat berarti untuk perkembangan PMR SMAN 1 Bungo. Silakan sampaikan kritik, saran, pertanyaan, atau apresiasi.</p>
      </div>

      <Row gutter={[32, 32]}>
        {/* Form */}
        <Col xs={24} md={14}>
          <Card title="Kirim Masukan" style={{ marginBottom: '24px' }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <CheckCircleOutlined style={{ fontSize: '48px', color: '#52c41a', marginBottom: '16px' }} />
                <h3 style={{ fontFamily: 'var(--font-heading)', margin: '0 0 8px' }}>Berhasil Terkirim!</h3>
                <p style={{ color: '#888' }}>Terima kasih atas masukan kamu. Tim kami akan membaca dan merespon.</p>
                <Button type="primary" onClick={() => setSent(false)}
                  style={{ background: accentColor, borderColor: accentColor }}>
                  Kirim Lagi
                </Button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ fontWeight: 600, display: 'block', marginBottom: '4px' }}>Nama *</label>
                  <Input placeholder="Nama lengkap" value={nama} onChange={e => setNama(e.target.value)} maxLength={50} />
                </div>
                <div>
                  <label style={{ fontWeight: 600, display: 'block', marginBottom: '4px' }}>Email (opsional)</label>
                  <Input placeholder="email@example.com" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div>
                  <label style={{ fontWeight: 600, display: 'block', marginBottom: '4px' }}>Kategori *</label>
                  <Select options={kategoriOptions} value={kategori} onChange={setKategori}
                    style={{ width: '100%' }} />
                </div>
                <div>
                  <label style={{ fontWeight: 600, display: 'block', marginBottom: '4px' }}>Pesan *</label>
                  <TextArea rows={5} placeholder="Tulis kritik, saran, atau pertanyaan kamu di sini..."
                    value={pesan} onChange={e => setPesan(e.target.value)} maxLength={1000}
                    showCount />
                </div>
                <Button type="primary" icon={<SendOutlined />} onClick={handleSubmit} loading={sending}
                  size="large" style={{ background: accentColor, borderColor: accentColor }}>
                  Kirim Masukan
                </Button>
              </div>
            )}
          </Card>
        </Col>

        {/* Replied feedback */}
        <Col xs={24} md={10}>
          <Card title="Balasan Terbaru" size="small">
            {existing.length > 0 ? (
              existing.map(item => (
                <div key={item.id} style={{ marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #f0f0f0' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                    <Tag color={
                      item.kategori === 'saran' ? 'blue'
                      : item.kategori === 'kritik' ? 'orange'
                      : item.kategori === 'pertanyaan' ? 'purple'
                      : 'green'
                    }>
                      {item.kategori}
                    </Tag>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.nama}</span>
                  </div>
                  <p style={{ margin: '0 0 8px', color: '#555', fontSize: '0.88rem' }}>
                    "{item.pesan}"
                  </p>
                  {item.balasan && (
                    <div style={{
                      background: `${accentColor}08`,
                      border: `1px solid ${accentColor}20`,
                      borderRadius: '8px', padding: '10px 14px',
                      fontSize: '0.88rem',
                    }}>
                      <strong style={{ color: accentColor }}>Balasan PMR:</strong>
                      <div style={{ marginTop: '4px', color: '#444' }}>{item.balasan}</div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <Empty description="Belum ada balasan" style={{ padding: '32px 0' }} />
            )}
          </Card>
        </Col>
      </Row>
    </div>
  )
}

'use client'

import React from 'react'
import { Table, Tag, Card, Empty } from 'antd'
import { CalendarOutlined, ClockCircleOutlined, EnvironmentOutlined } from '@ant-design/icons'
import { CalendarDays } from 'lucide-react'

interface JadwalViewProps {
  jadwal: any[]
  accentColor?: string
}

const statusConfig: Record<string, { color: string; label: string }> = {
  upcoming: { color: 'gold', label: 'Akan Datang' },
  berlangsung: { color: 'green', label: 'Berlangsung' },
  selesai: { color: 'default', label: 'Selesai' },
  dibatalkan: { color: 'red', label: 'Dibatalkan' },
}

export function JadwalView({ jadwal, accentColor = '#C41E3A' }: JadwalViewProps) {
  const columns = [
    {
      title: 'Kegiatan',
      dataIndex: 'kegiatan',
      key: 'kegiatan',
      render: (text: string) => (
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>{text}</span>
      ),
    },
    {
      title: 'Tanggal',
      dataIndex: 'tanggal',
      key: 'tanggal',
      render: (val: string) => (
        <span>
          <CalendarOutlined style={{ marginRight: '6px', color: '#999' }} />
          {val ? new Date(val).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
        </span>
      ),
    },
    {
      title: 'Waktu',
      key: 'waktu',
      render: (_: any, record: any) => (
        <span>
          <ClockCircleOutlined style={{ marginRight: '6px', color: '#999' }} />
          {record.waktuMulai || '—'}{record.waktuSelesai ? ` - ${record.waktuSelesai}` : ''}
        </span>
      ),
    },
    {
      title: 'Lokasi',
      dataIndex: 'lokasi',
      key: 'lokasi',
      render: (text: string) => text ? (
        <span><EnvironmentOutlined style={{ marginRight: '6px', color: '#999' }} />{text}</span>
      ) : '—',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const cfg = statusConfig[status] || statusConfig.upcoming
        return <Tag color={cfg.color}>{cfg.label}</Tag>
      },
      filters: [
        { text: 'Akan Datang', value: 'upcoming' },
        { text: 'Berlangsung', value: 'berlangsung' },
        { text: 'Selesai', value: 'selesai' },
        { text: 'Dibatalkan', value: 'dibatalkan' },
      ],
      onFilter: (value: any, record: any) => record.status === value,
    },
  ]

  return (
    <div className="container page-section">
      <div className="page-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <CalendarDays size={32} color={accentColor} /> Jadwal Kegiatan
        </h1>
        <p>Jadwal terkini kegiatan PMR. Data diperbarui secara realtime oleh pengurus.</p>
      </div>

      {jadwal.length > 0 ? (
        <Card style={{ overflow: 'hidden' }}>
          <Table
            columns={columns}
            dataSource={jadwal.map(j => ({ key: j.id, ...j }))}
            pagination={{ pageSize: 15 }}
            rowHoverable
          />
        </Card>
      ) : (
        <Card><Empty description="Belum ada jadwal kegiatan" /></Card>
      )}

      {jadwal.some(j => j.keterangan) && (
        <div style={{ marginTop: '24px' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, marginBottom: '12px' }}>Keterangan Tambahan</h3>
          {jadwal.filter(j => j.keterangan).map(j => (
            <Card key={j.id} size="small" style={{ marginBottom: '8px' }}>
              <strong>{j.kegiatan}:</strong> {j.keterangan}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

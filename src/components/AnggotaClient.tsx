'use client'

import React, { useState, useMemo } from 'react'
import { Table, Input, Tag, Avatar, Space, Button } from 'antd'
import { InstagramOutlined, SearchOutlined } from '@ant-design/icons'

const { Search } = Input

interface AnggotaClientProps {
  members: any[]
  themeStyle?: any
  accentColor?: string
}

export function AnggotaClient({ members, themeStyle, accentColor = '#C41E3A' }: AnggotaClientProps) {
  const [searchText, setSearchText] = useState('')
  const ts = themeStyle || {}

  const data = useMemo(() => {
    return members
      .filter((m) => {
        if (!searchText) return true
        const q = searchText.toLowerCase()
        return String(m.name || '').toLowerCase().includes(q) ||
               String(m.nis || '').toLowerCase().includes(q)
      })
      .map((m) => ({ key: m.id, ...m }))
  }, [members, searchText])

  const columns = [
    {
      title: 'Anggota',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: any) => (
        <Space size={12}>
          {record.foto && typeof record.foto === 'object' ? (
            <Avatar src={record.foto.sizes?.thumbnail?.url || record.foto.url} size={40} />
          ) : (
            <Avatar size={40} style={{
              backgroundColor: `${accentColor}14`,
              color: accentColor,
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
            }}>
              {text.charAt(0)}
            </Avatar>
          )}
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600, fontSize: '0.92rem',
            }}>
              {text}
            </div>
            {record.nis && (
              <div style={{ fontSize: '0.75rem', color: '#aaa', fontFamily: 'var(--font-body)' }}>
                NIS {record.nis}
              </div>
            )}
          </div>
        </Space>
      ),
    },
    {
      title: 'Jabatan',
      dataIndex: 'jabatan',
      key: 'jabatan',
      render: (val: any) => {
        const nama = typeof val === 'object' && val ? val.nama : String(val || '—')
        return (
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.85rem', fontWeight: 500,
          }}>
            {nama}
          </span>
        )
      },
    },
    {
      title: 'Divisi',
      dataIndex: 'divisi',
      key: 'divisi',
      render: (divisi: string) => (
        <Tag style={{
          borderRadius: '100px',
          fontFamily: 'var(--font-display)',
          fontWeight: 500,
          fontSize: '0.72rem',
          letterSpacing: '0.04em',
        }} color={divisi === 'pmr' ? 'magenta' : divisi === 'uks' ? 'cyan' : 'default'}>
          {divisi?.toUpperCase() || '—'}
        </Tag>
      ),
      filters: [
        { text: 'PMR', value: 'pmr' },
        { text: 'UKS', value: 'uks' },
      ],
      onFilter: (value: any, record: any) => record.divisi === value,
    },
    {
      title: 'Gol. Darah',
      dataIndex: 'golonganDarah',
      key: 'golDarah',
      render: (val: string) => (
        <span style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700, color: val ? accentColor : '#ddd',
          fontSize: '0.92rem',
        }}>
          {val || '—'}
        </span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag style={{
          borderRadius: '100px',
          fontFamily: 'var(--font-display)',
          fontWeight: 500,
          fontSize: '0.72rem',
        }} color={status === 'alumni' ? 'default' : 'success'}>
          {status === 'alumni' ? 'Alumni' : 'Aktif'}
        </Tag>
      ),
      filters: [
        { text: 'Aktif', value: 'aktif' },
        { text: 'Alumni', value: 'alumni' },
      ],
      onFilter: (value: any, record: any) => record.status === value,
    },
    {
      title: '',
      dataIndex: 'instagram',
      key: 'ig',
      width: 50,
      render: (url: string) => url ? (
        <a href={url} target="_blank" rel="noreferrer">
          <Button type="text" icon={<InstagramOutlined />} size="small"
            style={{ color: '#999' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#E1306C')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#999')}
          />
        </a>
      ) : null,
    }
  ]

  return (
    <div style={{
      background: ts.cardBorder ? undefined : '#fff',
      borderRadius: '12px',
      overflow: 'hidden',
      border: ts.cardBorder || '1px solid #f0f0f0',
      boxShadow: ts.cardShadow || 'none',
    }}>
      {/* Search bar */}
      <div style={{
        padding: '20px 24px',
        borderBottom: `1px solid ${ts.dividerColor || '#f0f0f0'}`,
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', flexWrap: 'wrap', gap: '12px',
      }}>
        <Search
          placeholder="Cari nama atau NIS..."
          allowClear
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 280 }}
          prefix={<SearchOutlined style={{ color: '#ccc' }} />}
        />
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.82rem', color: '#aaa', fontWeight: 500,
        }}>
          {data.length} anggota
        </span>
      </div>

      <Table
        columns={columns}
        dataSource={data}
        pagination={{ pageSize: 12, showSizeChanger: true }}
        rowHoverable
        size="middle"
      />
    </div>
  )
}

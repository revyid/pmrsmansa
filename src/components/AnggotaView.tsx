'use client'

import React from 'react'
import { AnggotaClient } from '@/components/AnggotaClient'
import { Users } from 'lucide-react'

interface AnggotaViewProps {
  members: any[]
  themeStyle?: any
  accentColor?: string
}

export function AnggotaView({ members, themeStyle, accentColor = '#C41E3A' }: AnggotaViewProps) {
  return (
    <div className="container page-section">
      <div className="page-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Users size={32} color={accentColor} /> Direktori Anggota
        </h1>
        <p>Pusat data anggota dan alumni PMR SMAN 1 Bungo. Filter berdasarkan status, divisi, atau cari langsung.</p>
      </div>
      <AnggotaClient members={members} themeStyle={themeStyle} accentColor={accentColor} />
    </div>
  )
}

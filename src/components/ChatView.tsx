'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Card, Empty, Input, Button, Dropdown, message, Modal, Spin, Popconfirm, Avatar } from 'antd'
import { SendOutlined, MoreOutlined, EditOutlined, DeleteOutlined, WarningOutlined } from '@ant-design/icons'
import { MessageSquare, Hand, Loader2 } from 'lucide-react'
import { useSession, signIn, signOut } from 'next-auth/react'
import useSWR from 'swr'

interface ChatViewProps {
  accentColor?: string
}

const fetcher = (url: string) => fetch(url).then(r => r.json())

export function ChatView({ accentColor = '#C41E3A' }: ChatViewProps) {
  const { data: session, status } = useSession()
  const [pesan, setPesan] = useState('')
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Local synced user info
  const [syncedUser, setSyncedUser] = useState<any>(null)
  
  // SWR for polling 
  const { data: chatData, mutate: mutateChat, isLoading } = useSWR('/api/chat-messages?limit=100&sort=-createdAt&depth=1', fetcher, {
    refreshInterval: 2000
  })

  useEffect(() => {
    if (session?.user) {
      fetch('/api/chat/sync')
        .then(r => r.json())
        .then(d => {
          if (d.user) setSyncedUser(d.user)
        })
    }
  }, [session])

  const messages = chatData?.docs ? [...chatData.docs].reverse() : []

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  const checkBan = () => {
    if (syncedUser?.bannedUntil && new Date(syncedUser.bannedUntil) > new Date()) {
      message.error(`Akun dinonaktifkan hingga ${new Date(syncedUser.bannedUntil).toLocaleString('id-ID')}`)
      return true
    }
    return false
  }

  const sendMessage = async () => {
    if (!session) return signIn('google')
    if (checkBan()) return
    if (!pesan.trim()) return

    setSending(true)
    try {
      const res = await fetch('/api/chat/ops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pesan: pesan.trim() }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setPesan('')
      mutateChat()
    } catch (e: any) {
      message.error(e.message || 'Gagal mengirim pesan')
    }
    setSending(false)
  }

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/chat/ops?id=${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      mutateChat()
    } catch (e: any) {
      message.error(e.message || 'Gagal menghapus pesan')
    }
  }

  const handleEdit = async (msg: any) => {
    if (checkBan() || msg.adminDeleted) return
    const newText = prompt('Edit Pesan:', msg.pesan)
    if (newText && newText.trim() !== msg.pesan) {
      try {
        const res = await fetch('/api/chat/ops', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: msg.id, pesan: newText.trim() }),
        })
        const data = await res.json()
        if (data.error) throw new Error(data.error)
        mutateChat()
      } catch (e: any) {
        message.error(e.message || 'Gagal mengedit pesan')
      }
    }
  }

  const handleReport = (msg: any) => {
    const reason = prompt('Alasan Report (contoh: spam, toxic):')
    if (!reason || !reason.trim()) return
    // Simple direct API to payload REST endpoint since we allow public create or we can create an endpoint.
    // For simplicity, we just use standard API and pass user id from frontend or an ops route.
    // Since Report create is locked to internal, we need an ops route!
    fetch('/api/chat/ops-report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        reportedUser: msg.user?.id || msg.user,
        message: msg.id,
        reason: reason.trim()
      })
    }).then(async r => {
      if (r.ok) {
        message.success('Report terkirim kpd admin.')
      } else {
        const err = await r.json()
        message.error(err.error || 'Gagal mengirim laporan')
      }
    })
  }

  const isBanned = syncedUser?.bannedUntil && new Date(syncedUser.bannedUntil) > new Date()

  return (
    <div className="container page-section">
      <div className="page-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <MessageSquare size={32} color={accentColor} /> Chat Publik
        </h1>
        <p>Ruang diskusi terbuka untuk anggota. Silakan Login menggunakan Google.</p>
        {status === 'authenticated' && syncedUser && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '16px', background: 'var(--color-surface)', padding: '8px 16px', borderRadius: '24px', border: '1px solid var(--color-border)', width: 'fit-content' }}>
            <Avatar src={syncedUser.avatarUrl} size="small">{syncedUser.name?.charAt(0)}</Avatar>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{syncedUser.name}</span>
            <Button type="text" size="small" danger onClick={() => signOut()}>Logout</Button>
            {isBanned && <span style={{ color: 'red', fontSize: '0.75rem', fontWeight: 'bold' }}><WarningOutlined /> BANNED</span>}
          </div>
        )}
      </div>

      <Card style={{ maxWidth: '750px', margin: '0 auto' }}>
        <div style={{
          height: '400px', overflowY: 'auto',
          padding: '16px', background: '#fafafa',
          borderRadius: '8px', marginBottom: '16px',
        }}>
          {isLoading && messages.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <Loader2 className="lucide-icon-spin" size={36} color={accentColor} style={{ display: 'inline-block' }} />
            </div>
          ) : messages.length === 0 ? (
            <Empty description={<span>Belum ada pesan. Mulai obrolan sekarang! <Hand size={16} /></span>} style={{ padding: '80px 0' }} />
          ) : (
            messages.map((msg: any) => {
              const uName = msg.user?.name || 'Anonim'
              const isMine = syncedUser && ((typeof msg.user === 'object' ? msg.user.id : msg.user) === syncedUser.id)
              
              const actions = []
              if (isMine && !msg.adminDeleted) {
                actions.push({ key: 'edit', label: 'Edit', icon: <EditOutlined />, onClick: () => handleEdit(msg) })
                actions.push({ key: 'delete', label: 'Hapus', danger: true, icon: <DeleteOutlined />, onClick: () => handleDelete(msg.id) })
              }
              if (!isMine) {
                actions.push({ key: 'report', label: 'Laporkan', danger: true, icon: <WarningOutlined />, onClick: () => handleReport(msg) })
              }

              return (
              <div key={msg.id} style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <Avatar src={msg.user?.avatarUrl} size={36} style={{ flexShrink: 0, fontWeight: 700, background: accentColor }}>
                    {uName.charAt(0).toUpperCase()}
                  </Avatar>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.9rem' }}>
                        {uName}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: '#aaa' }}>
                        {new Date(msg.createdAt).toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {status === 'authenticated' && (
                        <Dropdown menu={{ items: actions }} trigger={['click']}>
                          <Button type="text" size="small" icon={<MoreOutlined style={{ color: '#aaa' }}/>} style={{ padding: 0, marginLeft: 'auto' }} />
                        </Dropdown>
                      )}
                    </div>

                    <div className="chat-bubble" style={{ 
                        background: msg.adminDeleted ? '#fff0f0' : (isMine ? '#eff6ff' : '#ffffff'),
                        border: '1px solid', borderColor: msg.adminDeleted ? '#ffccc7' : '#e6e6e6',
                        display: 'inline-block',
                        color: msg.adminDeleted ? '#cf1322' : 'inherit',
                        fontStyle: msg.adminDeleted ? 'italic' : 'normal'
                      }}>
                      {msg.pesan}
                    </div>
                  </div>
                </div>
              </div>
            )})
          )}
          <div ref={bottomRef} />
        </div>

        {status === 'authenticated' ? (
          <div style={{ display: 'flex', gap: '8px' }}>
            <Input
              placeholder={isBanned ? `Diblokir s/d ${new Date(syncedUser.bannedUntil).toLocaleDateString()}` : "Tulis pesan..."}
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              onPressEnter={sendMessage}
              disabled={sending || isBanned}
              maxLength={500}
            />
            <Button
              type="primary"
              icon={<SendOutlined />}
              onClick={sendMessage}
              loading={sending}
              disabled={isBanned}
              style={{ background: accentColor, borderColor: accentColor }}
            >
              Kirim
            </Button>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '16px', background: '#f5f5f5', borderRadius: '8px', color: '#666', fontSize: '0.9rem' }}>
            Silakan <strong>Login</strong> menggunakan menu navigasi di atas untuk berinteraksi di chat publik ini.
          </div>
        )}
      </Card>
    </div>
  )
}

'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Layout, Menu, Button, Drawer, Modal, Dropdown, Avatar } from 'antd'
import { MenuOutlined, UserOutlined, LogoutOutlined, GoogleOutlined } from '@ant-design/icons'
import { useSession, signIn, signOut } from 'next-auth/react'

const { Header } = Layout

interface NavbarProps {
  logoUrl?: string | null
  websiteName?: string
  headerBg?: string
  headerText?: string
}

export function Navbar({ logoUrl, websiteName = 'PMR SMAN 1', headerBg = '#C41E3A', headerText = '#fff' }: NavbarProps) {
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const { data: session, status } = useSession()

  const isDark = headerBg.toLowerCase() !== '#ffffff' && headerBg.toLowerCase() !== '#fff' && !headerBg.toLowerCase().startsWith('#f')

  const menuItems = [
    { key: '/', label: <Link href="/">Beranda</Link> },
    { key: '/struktur', label: <Link href="/struktur">Struktur</Link> },
    { key: '/anggota', label: <Link href="/anggota">Anggota</Link> },
    { key: '/kegiatan', label: <Link href="/kegiatan">Kegiatan</Link> },
    { key: '/galeri', label: <Link href="/galeri">Galeri</Link> },
    { key: '/jadwal', label: <Link href="/jadwal">Jadwal</Link> },
    {
      key: '/materi',
      label: 'Materi',
      children: [
        { key: '/materi/pmr', label: <Link href="/materi/pmr">Materi PMR</Link> },
        { key: '/materi/uks', label: <Link href="/materi/uks">Materi UKS</Link> },
      ],
    },
    { key: '/chat', label: <Link href="/chat">Chat</Link> },
    { key: '/kritik-saran', label: <Link href="/kritik-saran">Kritik & Saran</Link> },
  ]

  const activeKey = (() => {
    if (pathname === '/') return '/'
    const match = menuItems.find(item => {
      if (item.key === '/') return false
      if (item.children) return item.children.some(c => pathname.startsWith(c.key))
      return pathname.startsWith(item.key)
    })
    if (match?.children) {
      const child = match.children.find(c => pathname.startsWith(c.key))
      return child?.key || match.key
    }
    return match?.key || '/'
  })()

  // Mobile drawer menu items (flat)
  const drawerItems = [
    { key: '/', label: 'Beranda', href: '/' },
    { key: '/struktur', label: 'Struktur', href: '/struktur' },
    { key: '/anggota', label: 'Anggota', href: '/anggota' },
    { key: '/kegiatan', label: 'Kegiatan', href: '/kegiatan' },
    { key: '/galeri', label: 'Galeri', href: '/galeri' },
    { key: '/jadwal', label: 'Jadwal', href: '/jadwal' },
    { key: '/materi/pmr', label: 'Materi PMR', href: '/materi/pmr' },
    { key: '/materi/uks', label: 'Materi UKS', href: '/materi/uks' },
    { key: '/chat', label: 'Chat Publik', href: '/chat' },
    { key: '/kritik-saran', label: 'Kritik & Saran', href: '/kritik-saran' },
  ]

  return (
    <>
      <nav>
        <Header style={{
          background: headerBg,
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
        height: '60px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      }}>
        {/* Logo */}
        <Link href="/" style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          marginRight: '32px', textDecoration: 'none', flexShrink: 0,
        }}>
          {logoUrl ? (
            <img src={logoUrl} alt="Logo" style={{ height: '36px', objectFit: 'contain' }} />
          ) : (
            <div style={{
              width: '32px', height: '32px',
              background: isDark ? '#fff' : headerText,
              color: isDark ? headerBg : '#fff',
              borderRadius: '6px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '18px',
            }}>
              +
            </div>
          )}
          <span style={{
            fontFamily: 'var(--font-heading)', fontWeight: 700,
            fontSize: '1rem', color: headerText, whiteSpace: 'nowrap',
          }}>
            {websiteName}
          </span>
        </Link>

        {/* Desktop menu */}
        <div className="hide-mobile" style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
          <Menu
            mode="horizontal"
            selectedKeys={[activeKey]}
            items={menuItems}
            style={{
              flex: 1, minWidth: 0, borderBottom: 'none', background: 'transparent',
              fontSize: '0.88rem',
            }}
            className={isDark ? 'dark-nav' : ''}
          />
        </div>

        {/* Global Auth (Desktop) */}
        <div className="hide-mobile" style={{ marginLeft: '16px', display: 'flex', alignItems: 'center' }}>
          {status === 'loading' ? (
            <Button type="text" loading style={{ color: headerText }} />
          ) : session?.user ? (
            <Dropdown
              menu={{
                items: [
                  { key: 'profile', label: session.user.name, icon: <UserOutlined />, disabled: true },
                  { type: 'divider' },
                  { key: 'logout', label: 'Logout', icon: <LogoutOutlined />, danger: true, onClick: () => signOut() },
                ],
              }}
              trigger={['click', 'hover']}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '4px 8px', borderRadius: '8px' }}>
                <Avatar src={session.user.image} size="small">{session.user.name?.charAt(0)}</Avatar>
              </div>
            </Dropdown>
          ) : (
            <Button 
              type="primary" 
              onClick={() => setLoginModalOpen(true)}
              style={{ background: isDark ? headerText : '#fff', color: isDark ? headerBg : '#333', fontWeight: 600, border: 'none' }}
            >
              Login
            </Button>
          )}
        </div>

        {/* Mobile hamburger */}
        <Button
          type="text"
          icon={<MenuOutlined style={{ color: headerText, fontSize: '20px' }} />}
          onClick={() => setDrawerOpen(true)}
          style={{ marginLeft: 'auto', display: 'none' }}
          className="show-mobile"
          id="mobile-menu-btn"
          aria-label="Toggle Navigation Menu"
        />
      </Header>
    </nav>

      {/* Mobile drawer */}
      <Drawer
        title={websiteName}
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        width={280}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {drawerItems.map(item => (
            <Link key={item.key} href={item.href} onClick={() => setDrawerOpen(false)}
              style={{
                padding: '10px 12px', borderRadius: '8px',
                color: pathname.startsWith(item.key) && (item.key !== '/' || pathname === '/')
                  ? headerBg : '#333',
                fontFamily: 'var(--font-heading)', fontWeight: 600,
                fontSize: '0.95rem', textDecoration: 'none',
                background: pathname.startsWith(item.key) && (item.key !== '/' || pathname === '/')
                  ? `${headerBg}10` : 'transparent',
              }}>
              {item.label}
            </Link>
          ))}

          {/* Auth in Mobile Drawer */}
          <div style={{ marginTop: '16px', borderTop: '1px solid #eee', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {status === 'loading' ? (
              <Button loading block>Memuat...</Button>
            ) : session?.user ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px' }}>
                  <Avatar src={session.user.image}>{session.user.name?.charAt(0)}</Avatar>
                  <span style={{ fontWeight: 600, fontFamily: 'var(--font-heading)' }}>{session.user.name}</span>
                </div>
                <Button danger block icon={<LogoutOutlined />} onClick={() => { setDrawerOpen(false); signOut() }} style={{ fontFamily: 'var(--font-heading)' }}>
                  Logout
                </Button>
              </>
            ) : (
              <Button type="primary" block onClick={() => { setDrawerOpen(false); setLoginModalOpen(true) }} style={{ background: '#C41E3A', fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
                Login
              </Button>
            )}
          </div>
        </div>
      </Drawer>

      {/* Login Modal */}
      <Modal
        title={null}
        open={loginModalOpen}
        onCancel={() => setLoginModalOpen(false)}
        footer={null}
        centered
        width={360}
        styles={{ body: { padding: '32px 24px', textAlign: 'center' } }}
      >
        <div style={{ marginBottom: '24px' }}>
          <div style={{
            width: '64px', height: '64px', margin: '0 auto 16px', background: '#f5f5f5',
            borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '28px', fontWeight: 800, color: '#333'
          }}>
            +
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', margin: '0 0 8px' }}>Masuk ke Portal</h2>
          <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
            Login untuk mengirimkan pesan di Chat Publik, melaporkan pelanggaran, dan berinteraksi.
          </p>
        </div>
        <Button
          type="primary"
          block
          size="large"
          icon={<GoogleOutlined />}
          onClick={() => signIn('google')}
          style={{ background: '#4285F4', border: 'none', height: '48px', fontWeight: 600, fontFamily: 'var(--font-heading)', borderRadius: '8px' }}
        >
          Lanjutkan dengan Google
        </Button>
      </Modal>

      <style>{`
        @media (max-width: 768px) {
          #mobile-menu-btn { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  )
}

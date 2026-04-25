'use client'

import React from 'react'
import Link from 'next/link'
import { Row, Col, Card, Button, Tag, Empty, Carousel } from 'antd'
import {
  ReadOutlined, TeamOutlined, MedicineBoxOutlined,
  CalendarOutlined, PictureOutlined, MessageOutlined,
  ArrowRightOutlined, HeartFilled,
} from '@ant-design/icons'
import { BookOpen, Link as LinkIcon } from 'lucide-react'
import type { ThemePreset } from '@/lib/themes'

interface DashboardViewProps {
  latestMateriPmr: any[]
  latestKegiatan?: any[]
  heroConfig: { tagline: string; title: string; highlight: string; description: string }
  accentColor: string
  themeStyle: ThemePreset['style']
}

export function DashboardView({ latestMateriPmr, latestKegiatan = [], heroConfig, accentColor, themeStyle: ts }: DashboardViewProps) {

  return (
    <div>
      {/* ── HERO ── */}
      <div style={{
        background: ts.heroBg,
        padding: '72px 0 56px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div className="container">
          <Row gutter={[40, 32]} align="middle">
            <Col xs={24} md={14}>
              <Tag color={accentColor} style={{ marginBottom: '16px', fontSize: '13px', padding: '2px 12px' }}>
                <HeartFilled style={{ marginRight: '4px' }} /> {heroConfig.tagline}
              </Tag>
              <h1 style={{
                fontFamily: 'var(--font-heading)', fontWeight: 800,
                fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
                lineHeight: 1.2, margin: '0 0 20px',
                color: ts.heroTitleColor,
              }}>
                {heroConfig.title}
              </h1>
              <p style={{
                fontSize: '1.05rem', lineHeight: 1.7,
                color: ts.heroSubColor, margin: '0 0 28px', maxWidth: '520px',
              }}>
                {heroConfig.description}
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link href="/materi/pmr">
                  <Button type="primary" size="large" icon={<ReadOutlined />}
                    style={{ borderRadius: ts.buttonRadius, fontFamily: 'var(--font-heading)' }}>
                    Mulai Belajar
                  </Button>
                </Link>
                <Link href="/kegiatan">
                  <Button size="large" icon={<CalendarOutlined />}
                    style={{ borderRadius: ts.buttonRadius, fontFamily: 'var(--font-heading)' }}>
                    Lihat Kegiatan
                  </Button>
                </Link>
              </div>
            </Col>
            <Col xs={24} md={10}>
              {/* Quick info cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { icon: <MedicineBoxOutlined />, title: 'Pertolongan Pertama', desc: 'Pelatihan P3K & tanggap darurat', link: '/materi/pmr' },
                  { icon: <TeamOutlined />, title: 'Struktur Organisasi', desc: 'Jajaran kepengurusan PMR', link: '/struktur' },
                  { icon: <PictureOutlined />, title: 'Galeri Kegiatan', desc: 'Dokumentasi foto & video', link: '/galeri' },
                ].map((item, i) => (
                  <Link key={i} href={item.link} style={{ textDecoration: 'none' }}>
                    <Card size="small" hoverable style={{
                      border: ts.cardBorder,
                      boxShadow: ts.cardShadow,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <div style={{
                          width: '40px', height: '40px', borderRadius: '10px',
                          background: ts.iconBg, color: ts.iconColor,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '18px', flexShrink: 0,
                        }}>
                          {item.icon}
                        </div>
                        <div>
                          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.92rem' }}>
                            {item.title}
                          </div>
                          <div style={{ fontSize: '0.82rem', color: '#888' }}>{item.desc}</div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </Col>
          </Row>
        </div>
      </div>

      {/* ── QUICK STATS ── */}
      <div style={{ background: '#fff', borderBottom: '1px solid #f0f0f0' }}>
        <div className="container" style={{ padding: '24px 20px' }}>
          <Row gutter={[24, 16]} justify="center">
            {[
              { label: 'Materi', value: `${latestMateriPmr.length}+`, color: accentColor },
              { label: 'Kegiatan', value: `${latestKegiatan.length}+`, color: '#1890ff' },
              { label: 'PMR & UKS', value: '2 Divisi', color: '#52c41a' },
            ].map((stat, i) => (
              <Col xs={8} key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.4rem', color: stat.color }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#999' }}>{stat.label}</div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* ── LATEST MATERI ── */}
      <div className="page-section" style={{ background: '#fafafa' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.35rem', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={24} color={accentColor} /> Materi Terbaru
            </h2>
            <Link href="/materi/pmr">
              <Button type="link" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
                Lihat Semua <ArrowRightOutlined />
              </Button>
            </Link>
          </div>

          {latestMateriPmr.length > 0 ? (
            <Row gutter={[20, 20]}>
              {latestMateriPmr.slice(0, 4).map(materi => (
                <Col xs={24} sm={12} lg={6} key={materi.id}>
                  <Link href={`/materi/pmr/${materi.slug}`} style={{ display: 'block' }}>
                    <Card hoverable size="small" style={{
                      height: '100%', overflow: 'hidden',
                      border: ts.cardBorder, boxShadow: ts.cardShadow,
                    }}
                    cover={
                      materi.thumbnail && typeof materi.thumbnail === 'object' ? (
                        <div style={{ height: '160px', overflow: 'hidden' }}>
                          <img alt={materi.judul} src={materi.thumbnail.url}
                            style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                        </div>
                      ) : (
                        <div style={{ height: '160px', background: `${accentColor}08`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <ReadOutlined style={{ fontSize: '32px', color: `${accentColor}40` }} />
                        </div>
                      )
                    }>
                      {materi.kategori && typeof materi.kategori === 'object' && (
                        <Tag color={accentColor} style={{ marginBottom: '8px', fontSize: '11px' }}>{materi.kategori.nama}</Tag>
                      )}
                      <h4 style={{
                        fontFamily: 'var(--font-heading)', fontWeight: 600,
                        fontSize: '0.95rem', margin: '0 0 6px', lineHeight: 1.35,
                        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                      }}>
                        {materi.judul}
                      </h4>
                      <p style={{ fontSize: '0.82rem', color: '#888', margin: 0, lineHeight: 1.5,
                        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {materi.konten?.replace(/[#*_\[\]]/g, '').substring(0, 100)}
                      </p>
                    </Card>
                  </Link>
                </Col>
              ))}
            </Row>
          ) : (
            <Card><Empty description="Belum ada materi" /></Card>
          )}
        </div>
      </div>

      {/* ── QUICK LINKS ── */}
      <div className="page-section">
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.35rem', margin: '0 0 24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LinkIcon size={24} color={accentColor} /> Akses Cepat
          </h2>
          <Row gutter={[16, 16]}>
            {[
              { icon: <CalendarOutlined />, title: 'Jadwal Kegiatan', desc: 'Lihat jadwal terkini', href: '/jadwal', color: '#1890ff' },
              { icon: <PictureOutlined />, title: 'Galeri Foto', desc: 'Dokumentasi kegiatan', href: '/galeri', color: '#52c41a' },
              { icon: <MessageOutlined />, title: 'Chat Publik', desc: 'Diskusi bersama', href: '/chat', color: '#722ed1' },
              { icon: <HeartFilled />, title: 'Kritik & Saran', desc: 'Bantu kami lebih baik', href: '/kritik-saran', color: '#eb2f96' },
            ].map((item, i) => (
              <Col xs={12} sm={6} key={i}>
                <Link href={item.href} style={{ textDecoration: 'none' }}>
                  <Card hoverable size="small" style={{
                    textAlign: 'center', height: '100%',
                    border: ts.cardBorder, boxShadow: ts.cardShadow,
                  }}>
                    <div style={{
                      fontSize: '28px', color: item.color,
                      marginBottom: '8px',
                    }}>
                      {item.icon}
                    </div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '4px' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#999' }}>{item.desc}</div>
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
        </div>
      </div>
    </div>
  )
}

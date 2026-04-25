'use client'

import React from 'react'
import Link from 'next/link'

interface FooterViewProps {
  text: string
  links: { label: string; url: string }[]
  sosmed: { platform: string; url: string }[]
  footerBg: string
  footerText: string
  accentColor: string
}

export function FooterView({ text, links, sosmed, footerBg, footerText: ftColor, accentColor }: FooterViewProps) {
  return (
    <footer style={{ backgroundColor: footerBg, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
      <div className="container" style={{ padding: '40px 20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '32px', marginBottom: '32px' }}>
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: ftColor, marginBottom: '6px' }}>
              PMR SMAN 1 Bungo
            </div>
            <p style={{ fontSize: '0.85rem', color: ftColor, opacity: 0.5, margin: 0, maxWidth: '280px', lineHeight: 1.5 }}>
              Melayani dengan hati, berkarya untuk sesama.
            </p>
          </div>

          {/* Quick links */}
          <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: ftColor, opacity: 0.4, marginBottom: '10px', fontFamily: 'var(--font-heading)' }}>
                NAVIGASI
              </div>
              {[
                { label: 'Beranda', href: '/' },
                { label: 'Struktur', href: '/struktur' },
                { label: 'Kegiatan', href: '/kegiatan' },
                { label: 'Galeri', href: '/galeri' },
                { label: 'Jadwal', href: '/jadwal' },
              ].map((l, i) => (
                <Link key={i} href={l.href} style={{ display: 'block', color: ftColor, opacity: 0.6, fontSize: '0.85rem', marginBottom: '5px', textDecoration: 'none' }}>
                  {l.label}
                </Link>
              ))}
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: ftColor, opacity: 0.4, marginBottom: '10px', fontFamily: 'var(--font-heading)' }}>
                LAINNYA
              </div>
              {[
                { label: 'Materi PMR', href: '/materi/pmr' },
                { label: 'Materi UKS', href: '/materi/uks' },
                { label: 'Chat', href: '/chat' },
                { label: 'Kritik & Saran', href: '/kritik-saran' },
              ].map((l, i) => (
                <Link key={i} href={l.href} style={{ display: 'block', color: ftColor, opacity: 0.6, fontSize: '0.85rem', marginBottom: '5px', textDecoration: 'none' }}>
                  {l.label}
                </Link>
              ))}
            </div>

            {sosmed.length > 0 && (
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: ftColor, opacity: 0.4, marginBottom: '10px', fontFamily: 'var(--font-heading)' }}>
                  SOSIAL MEDIA
                </div>
                {sosmed.map((s, i) => (
                  <a key={i} href={s.url} target="_blank" rel="noreferrer"
                    style={{ display: 'block', color: ftColor, opacity: 0.6, fontSize: '0.85rem', marginBottom: '5px', textDecoration: 'none' }}>
                    {s.platform}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: `1px solid ${ftColor}15`, paddingTop: '16px', fontSize: '0.78rem', color: ftColor, opacity: 0.35 }}>
          © {new Date().getFullYear()} {text}
        </div>
      </div>
    </footer>
  )
}

export interface ThemePreset {
  label: string
  // Ant Design token overrides
  token: {
    colorPrimary: string
    colorBgContainer: string
    colorText: string
    borderRadius: number
    fontFamily: string
  }
  algorithm?: 'dark' | 'default'
  // Layout colors
  headerBg: string
  headerText: string
  bodyBg: string
  footerBg: string
  footerText: string
  accentColor: string
  // Unique visual identity per theme
  style: {
    // Hero section
    heroBg: string
    heroTitleColor: string
    heroSubColor: string
    // Cards
    cardShadow: string
    cardBorder: string
    cardHoverShadow: string
    // Buttons
    buttonRadius: number
    // Sections
    sectionDivider: string
    // Special effects
    tagStyle: 'solid' | 'outlined' | 'pill'
    // Feature card icon background
    iconBg: string
    iconColor: string
    // Divider
    dividerColor: string
    // Table
    tableHeaderBg: string
    tableHeaderColor: string
    // Breadcrumb
    breadcrumbBg: string
  }
}

export const themePresets: Record<string, ThemePreset> = {
  // ────────────────────────────
  // 1. PMR MERAH KLASIK
  // Sharp, professional, bold red accents on clean white
  // ────────────────────────────
  'merah-klasik': {
    label: '🔴 PMR Merah Klasik',
    token: {
      colorPrimary: '#C41E3A',
      colorBgContainer: '#ffffff',
      colorText: '#1f1f1f',
      borderRadius: 8,
      fontFamily: `'Nunito', 'Be Vietnam Pro', sans-serif`,
    },
    headerBg: '#ffffff',
    headerText: '#C41E3A',
    bodyBg: '#F5F5F5',
    footerBg: '#1a1a2e',
    footerText: '#ffffffb3',
    accentColor: '#C41E3A',
    style: {
      heroBg: 'linear-gradient(180deg, #fff 0%, #fff5f5 100%)',
      heroTitleColor: '#1f1f1f',
      heroSubColor: '#666',
      cardShadow: '0 2px 8px rgba(0,0,0,0.06)',
      cardBorder: '1px solid #f0f0f0',
      cardHoverShadow: '0 6px 20px rgba(196,30,58,0.12)',
      buttonRadius: 6,
      sectionDivider: '#f0f0f0',
      tagStyle: 'solid',
      iconBg: '#fff1f0',
      iconColor: '#C41E3A',
      dividerColor: '#f0f0f0',
      tableHeaderBg: '#fafafa',
      tableHeaderColor: '#1f1f1f',
      breadcrumbBg: 'transparent',
    },
  },

  // ────────────────────────────
  // 2. BIRU PROFESIONAL
  // Corporate enterprise, dark navy header, subtle blue tints
  // ────────────────────────────
  'biru-profesional': {
    label: '🔵 Biru Profesional',
    token: {
      colorPrimary: '#1677ff',
      colorBgContainer: '#ffffff',
      colorText: '#1f1f1f',
      borderRadius: 6,
      fontFamily: `'Nunito', 'Be Vietnam Pro', sans-serif`,
    },
    headerBg: '#001529',
    headerText: '#ffffff',
    bodyBg: '#f0f4ff',
    footerBg: '#001529',
    footerText: '#ffffffb3',
    accentColor: '#1677ff',
    style: {
      heroBg: 'linear-gradient(135deg, #001529 0%, #003a8c 50%, #0050b3 100%)',
      heroTitleColor: '#ffffff',
      heroSubColor: '#ffffffb3',
      cardShadow: '0 1px 4px rgba(0,21,41,0.08)',
      cardBorder: '1px solid #e6f4ff',
      cardHoverShadow: '0 4px 16px rgba(22,119,255,0.15)',
      buttonRadius: 4,
      sectionDivider: '#e6f4ff',
      tagStyle: 'outlined',
      iconBg: '#e6f4ff',
      iconColor: '#1677ff',
      dividerColor: '#d6e4ff',
      tableHeaderBg: '#e6f4ff',
      tableHeaderColor: '#001529',
      breadcrumbBg: '#e6f4ff',
    },
  },

  // ────────────────────────────
  // 3. HIJAU ALAM
  // Organic, nature-inspired, large rounded corners, leaf-soft
  // ────────────────────────────
  'hijau-alam': {
    label: '🟢 Hijau Alam',
    token: {
      colorPrimary: '#389e0d',
      colorBgContainer: '#ffffff',
      colorText: '#1f1f1f',
      borderRadius: 16,
      fontFamily: `'Nunito', 'Be Vietnam Pro', sans-serif`,
    },
    headerBg: '#f6ffed',
    headerText: '#237804',
    bodyBg: '#f6ffed',
    footerBg: '#135200',
    footerText: '#ffffffcc',
    accentColor: '#52c41a',
    style: {
      heroBg: 'linear-gradient(180deg, #f6ffed 0%, #d9f7be 50%, #f6ffed 100%)',
      heroTitleColor: '#135200',
      heroSubColor: '#389e0d',
      cardShadow: '0 4px 12px rgba(82,196,26,0.08)',
      cardBorder: '1px solid #d9f7be',
      cardHoverShadow: '0 8px 24px rgba(82,196,26,0.16)',
      buttonRadius: 20,
      sectionDivider: '#b7eb8f',
      tagStyle: 'pill',
      iconBg: '#d9f7be',
      iconColor: '#237804',
      dividerColor: '#b7eb8f',
      tableHeaderBg: '#d9f7be',
      tableHeaderColor: '#135200',
      breadcrumbBg: '#d9f7be80',
    },
  },

  // ────────────────────────────
  // 4. UNGU ELEGAN
  // Glassmorphism, frosted cards, luxury purple gradient
  // ────────────────────────────
  'ungu-elegan': {
    label: '🟣 Ungu Elegan',
    token: {
      colorPrimary: '#722ed1',
      colorBgContainer: '#ffffff',
      colorText: '#1f1f1f',
      borderRadius: 16,
      fontFamily: `'Nunito', 'Be Vietnam Pro', sans-serif`,
    },
    headerBg: 'rgba(249,240,255,0.85)',
    headerText: '#531dab',
    bodyBg: '#f9f0ff',
    footerBg: '#22075e',
    footerText: '#ffffffcc',
    accentColor: '#b37feb',
    style: {
      heroBg: 'linear-gradient(135deg, #f9f0ff 0%, #efdbff 40%, #d3adf7 100%)',
      heroTitleColor: '#22075e',
      heroSubColor: '#531dab',
      cardShadow: '0 8px 32px rgba(114,46,209,0.08)',
      cardBorder: '1px solid rgba(179,127,235,0.2)',
      cardHoverShadow: '0 12px 40px rgba(114,46,209,0.18)',
      buttonRadius: 20,
      sectionDivider: '#efdbff',
      tagStyle: 'pill',
      iconBg: 'rgba(239,219,255,0.6)',
      iconColor: '#722ed1',
      dividerColor: '#d3adf7',
      tableHeaderBg: '#f9f0ff',
      tableHeaderColor: '#22075e',
      breadcrumbBg: 'rgba(239,219,255,0.5)',
    },
  },

  // ────────────────────────────
  // 5. EMAS PRESTASI
  // Gold metallic, warm tones, achievement/trophy feel
  // ────────────────────────────
  'emas-prestasi': {
    label: '🟡 Emas Prestasi',
    token: {
      colorPrimary: '#d48806',
      colorBgContainer: '#fffef8',
      colorText: '#1f1f1f',
      borderRadius: 8,
      fontFamily: `'Nunito', 'Be Vietnam Pro', sans-serif`,
    },
    headerBg: '#2c1a05',
    headerText: '#ffd666',
    bodyBg: '#fffef5',
    footerBg: '#2c1a05',
    footerText: '#ffd666b3',
    accentColor: '#faad14',
    style: {
      heroBg: 'linear-gradient(135deg, #2c1a05 0%, #614700 50%, #874d00 100%)',
      heroTitleColor: '#ffd666',
      heroSubColor: '#ffffffb3',
      cardShadow: '0 2px 12px rgba(212,136,6,0.1)',
      cardBorder: '1px solid #ffe58f',
      cardHoverShadow: '0 6px 24px rgba(250,173,20,0.2)',
      buttonRadius: 6,
      sectionDivider: '#ffe58f',
      tagStyle: 'solid',
      iconBg: '#fffbe6',
      iconColor: '#ad6800',
      dividerColor: '#ffe58f',
      tableHeaderBg: '#fffbe6',
      tableHeaderColor: '#614700',
      breadcrumbBg: '#fffbe680',
    },
  },

  // ────────────────────────────
  // 6. NAVY FORMAL
  // Military precision, sharp corners, structured grids
  // ────────────────────────────
  'navy-formal': {
    label: '🌊 Navy Formal',
    token: {
      colorPrimary: '#0958d9',
      colorBgContainer: '#ffffff',
      colorText: '#1f1f1f',
      borderRadius: 2,
      fontFamily: `'Nunito', 'Be Vietnam Pro', sans-serif`,
    },
    headerBg: '#001d66',
    headerText: '#ffffff',
    bodyBg: '#f0f4ff',
    footerBg: '#00133e',
    footerText: '#ffffffb3',
    accentColor: '#4096ff',
    style: {
      heroBg: 'linear-gradient(180deg, #001d66 0%, #002c8c 60%, #003eb3 100%)',
      heroTitleColor: '#ffffff',
      heroSubColor: '#ffffffb3',
      cardShadow: 'none',
      cardBorder: '2px solid #d6e4ff',
      cardHoverShadow: '0 0 0 2px #4096ff',
      buttonRadius: 2,
      sectionDivider: '#adc6ff',
      tagStyle: 'outlined',
      iconBg: '#d6e4ff',
      iconColor: '#003eb3',
      dividerColor: '#adc6ff',
      tableHeaderBg: '#001d66',
      tableHeaderColor: '#ffffff',
      breadcrumbBg: '#d6e4ff',
    },
  },

  // ────────────────────────────
  // 7. TEAL MODERN
  // Clean geometry, balanced whitespace, modern flat
  // ────────────────────────────
  'teal-modern': {
    label: '🩵 Teal Modern',
    token: {
      colorPrimary: '#08979c',
      colorBgContainer: '#ffffff',
      colorText: '#1f1f1f',
      borderRadius: 12,
      fontFamily: `'Nunito', 'Be Vietnam Pro', sans-serif`,
    },
    headerBg: '#e6fffb',
    headerText: '#006d75',
    bodyBg: '#f0fffe',
    footerBg: '#004b50',
    footerText: '#ffffffcc',
    accentColor: '#13c2c2',
    style: {
      heroBg: 'linear-gradient(180deg, #e6fffb 0%, #b5f5ec 50%, #e6fffb 100%)',
      heroTitleColor: '#002329',
      heroSubColor: '#006d75',
      cardShadow: '0 2px 8px rgba(8,151,156,0.06)',
      cardBorder: '1px solid #b5f5ec',
      cardHoverShadow: '0 4px 16px rgba(19,194,194,0.16)',
      buttonRadius: 12,
      sectionDivider: '#87e8de',
      tagStyle: 'solid',
      iconBg: '#b5f5ec',
      iconColor: '#006d75',
      dividerColor: '#87e8de',
      tableHeaderBg: '#e6fffb',
      tableHeaderColor: '#002329',
      breadcrumbBg: '#b5f5ec80',
    },
  },

  // ────────────────────────────
  // 8. MAGENTA ENERGIK
  // Playful, pill shapes, vibrant pinks, fun & youthful
  // ────────────────────────────
  'magenta-energik': {
    label: '🩷 Magenta Energik',
    token: {
      colorPrimary: '#c41d7f',
      colorBgContainer: '#ffffff',
      colorText: '#1f1f1f',
      borderRadius: 24,
      fontFamily: `'Nunito', 'Be Vietnam Pro', sans-serif`,
    },
    headerBg: '#fff0f6',
    headerText: '#9e1068',
    bodyBg: '#fff5f8',
    footerBg: '#520339',
    footerText: '#ffffffcc',
    accentColor: '#eb2f96',
    style: {
      heroBg: 'linear-gradient(135deg, #fff0f6 0%, #ffadd2 40%, #ff85c0 100%)',
      heroTitleColor: '#520339',
      heroSubColor: '#9e1068',
      cardShadow: '0 4px 16px rgba(235,47,150,0.08)',
      cardBorder: '1px solid #ffadd2',
      cardHoverShadow: '0 8px 32px rgba(235,47,150,0.18)',
      buttonRadius: 24,
      sectionDivider: '#ffadd2',
      tagStyle: 'pill',
      iconBg: '#fff0f6',
      iconColor: '#c41d7f',
      dividerColor: '#ffadd2',
      tableHeaderBg: '#fff0f6',
      tableHeaderColor: '#520339',
      breadcrumbBg: '#ffadd280',
    },
  },

  // ────────────────────────────
  // 9. ABU MINIMALIS
  // Ultra-minimal, thin borders, muted, typography-focused
  // ────────────────────────────
  'abu-minimalis': {
    label: '⚪ Abu Minimalis',
    token: {
      colorPrimary: '#595959',
      colorBgContainer: '#ffffff',
      colorText: '#262626',
      borderRadius: 4,
      fontFamily: `'Nunito', 'Be Vietnam Pro', sans-serif`,
    },
    headerBg: '#ffffff',
    headerText: '#262626',
    bodyBg: '#fafafa',
    footerBg: '#262626',
    footerText: '#ffffffb3',
    accentColor: '#8c8c8c',
    style: {
      heroBg: '#ffffff',
      heroTitleColor: '#262626',
      heroSubColor: '#8c8c8c',
      cardShadow: 'none',
      cardBorder: '1px solid #e8e8e8',
      cardHoverShadow: '0 2px 8px rgba(0,0,0,0.08)',
      buttonRadius: 4,
      sectionDivider: '#e8e8e8',
      tagStyle: 'outlined',
      iconBg: '#f5f5f5',
      iconColor: '#595959',
      dividerColor: '#e8e8e8',
      tableHeaderBg: '#fafafa',
      tableHeaderColor: '#262626',
      breadcrumbBg: 'transparent',
    },
  },

  // ────────────────────────────
  // 10. DARK PROFESSIONAL
  // Full dark mode, neon red accents, subtle glow effects
  // ────────────────────────────
  'gelap-profesional': {
    label: '🌑 Dark Professional',
    token: {
      colorPrimary: '#ff4d6a',
      colorBgContainer: '#1f1f1f',
      colorText: '#ffffffd9',
      borderRadius: 8,
      fontFamily: `'Nunito', 'Be Vietnam Pro', sans-serif`,
    },
    algorithm: 'dark',
    headerBg: '#141414',
    headerText: '#ffffffd9',
    bodyBg: '#0a0a0a',
    footerBg: '#000000',
    footerText: '#ffffff80',
    accentColor: '#ff4d6a',
    style: {
      heroBg: 'linear-gradient(180deg, #141414 0%, #1a1a2e 50%, #0f0f23 100%)',
      heroTitleColor: '#ffffffd9',
      heroSubColor: '#ffffff80',
      cardShadow: '0 2px 12px rgba(0,0,0,0.3)',
      cardBorder: '1px solid #303030',
      cardHoverShadow: '0 4px 24px rgba(255,77,106,0.15)',
      buttonRadius: 6,
      sectionDivider: '#303030',
      tagStyle: 'solid',
      iconBg: '#1a1a2e',
      iconColor: '#ff4d6a',
      dividerColor: '#303030',
      tableHeaderBg: '#1a1a2e',
      tableHeaderColor: '#ffffffd9',
      breadcrumbBg: '#1a1a2e',
    },
  },
}

export const getThemePreset = (key: string): ThemePreset => {
  return themePresets[key] || themePresets['merah-klasik']
}

'use client'

import '@ant-design/v5-patch-for-react-19'
import React from 'react'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { ConfigProvider, theme as antTheme, App } from 'antd'
import type { ThemePreset } from '@/lib/themes'

interface AntdProviderProps {
  children: React.ReactNode
  themePreset?: ThemePreset
}

export function AntdProvider({ children, themePreset }: AntdProviderProps) {
  const preset = themePreset

  return (
    <AntdRegistry>
      <ConfigProvider
        theme={{
          token: preset ? {
            colorPrimary: preset.token.colorPrimary,
            fontFamily: preset.token.fontFamily,
            borderRadius: preset.token.borderRadius,
            colorBgContainer: preset.token.colorBgContainer,
            colorText: preset.token.colorText,
          } : {
            colorPrimary: '#C41E3A',
            fontFamily: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`,
            borderRadius: 8,
          },
          algorithm: preset?.algorithm === 'dark' ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
        }}
      >
        <App>
          {children}
        </App>
      </ConfigProvider>
    </AntdRegistry>
  )
}

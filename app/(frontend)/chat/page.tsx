import React from 'react'
import { ChatView } from '@/components/ChatView'
import { getThemePreset } from '@/lib/themes'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export const metadata = { title: 'Chat Publik' }

export default async function ChatPage() {
  let accentColor = '#C41E3A'

  try {
    const payload = await getPayload({ config: configPromise })
    const settings = await payload.findGlobal({ slug: 'settings' })
    if (settings.tema) accentColor = getThemePreset(settings.tema).accentColor
  } catch (e) {}

  return <ChatView accentColor={accentColor} />
}

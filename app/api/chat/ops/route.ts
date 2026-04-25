import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

async function getPayloadUser(email: string) {
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'public-users',
    where: { email: { equals: email } },
    limit: 1
  })
  return res.docs[0]
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session || !session.user || !session.user.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { pesan } = await req.json()
  if (!pesan) return NextResponse.json({ error: 'Pesan kosong' }, { status: 400 })

  const pUser = await getPayloadUser(session.user.email)
  if (!pUser) return NextResponse.json({ error: 'Sync failed' }, { status: 400 })
  
  if (pUser.bannedUntil && new Date(pUser.bannedUntil) > new Date()) {
    return NextResponse.json({ error: 'Akun Anda sedang dibatasi karena pelanggaran.' }, { status: 403 })
  }

  const payload = await getPayload({ config: configPromise })
  try {
    const msg = await payload.create({
      collection: 'chat-messages',
      data: {
        user: pUser.id,
        pesan: pesan,
      },
      // Bypass access check so our API can create it directly, the hook will trace everything correctly.
      // Wait, if overrideAccess: false, req.user must be the public-user. Let's build a fake req user context.
      req: {
        user: { collection: 'public-users', id: pUser.id, email: pUser.email } as any
      } as any,
      overrideAccess: false,
    })
    return NextResponse.json({ message: msg })
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Error mengirim' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  const session = await auth()
  if (!session || !session.user || !session.user.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id, pesan } = await req.json()
  const pUser = await getPayloadUser(session.user.email)
  if (!pUser) return NextResponse.json({ error: 'Sync failed' }, { status: 400 })

  if (pUser.bannedUntil && new Date(pUser.bannedUntil) > new Date()) {
    return NextResponse.json({ error: 'Akun Anda sedang dibatasi karena pelanggaran.' }, { status: 403 })
  }

  const payload = await getPayload({ config: configPromise })
  try {
    const target = await payload.findByID({ collection: 'chat-messages', id })
    // Ensure ownership
    if (target.user !== null && typeof target.user === 'object' && target.user.id !== pUser.id) return NextResponse.json({ error: 'Bukan pesan Anda' }, { status: 403 })
    if ((target.user === null || typeof target.user !== 'object') && target.user !== pUser.id) return NextResponse.json({ error: 'Bukan pesan Anda' }, { status: 403 })
    
    if (target.adminDeleted) return NextResponse.json({ error: 'Pesan telah dihapus paksa, tidak bisa diedit.' }, { status: 403 })

    const updated = await payload.update({
      collection: 'chat-messages',
      id,
      data: { pesan },
      req: {
        user: { collection: 'public-users', id: pUser.id, email: pUser.email } as any
      } as any,
      overrideAccess: true, // we already verified ownership
    })
    return NextResponse.json({ message: updated })
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Error edit' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const session = await auth()
  if (!session || !session.user || !session.user.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'No ID' }, { status: 400 })

  const pUser = await getPayloadUser(session.user.email)
  if (!pUser) return NextResponse.json({ error: 'Sync failed' }, { status: 400 })

  const payload = await getPayload({ config: configPromise })
  try {
    const target = await payload.findByID({ collection: 'chat-messages', id })
    if (target.user !== null && typeof target.user === 'object' && target.user.id !== pUser.id) return NextResponse.json({ error: 'Bukan pesan Anda' }, { status: 403 })
    if ((target.user === null || typeof target.user !== 'object') && target.user !== pUser.id) return NextResponse.json({ error: 'Bukan pesan Anda' }, { status: 403 })

    await payload.delete({
      collection: 'chat-messages',
      id,
      overrideAccess: true
    })
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function POST(req: Request) {
  const session = await auth()
  if (!session || !session.user || !session.user.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { reportedUser, message, reason } = await req.json()
  if (!reportedUser || !reason) return NextResponse.json({ error: 'Data tidak lengkap' }, { status: 400 })

  const payload = await getPayload({ config: configPromise })
  
  // get reporter
  const rRes = await payload.find({
    collection: 'public-users',
    where: { email: { equals: session.user.email } },
    limit: 1
  })
  
  if (!rRes.docs[0]) return NextResponse.json({ error: 'Failed' }, { status: 400 })

  try {
    const report = await payload.create({
      collection: 'chat-reports',
      data: {
        reporter: rRes.docs[0].id,
        reportedUser: reportedUser,
        message: message,
        reason: reason,
        status: 'pending'
      },
      overrideAccess: true,
    })
    return NextResponse.json({ success: true, report })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

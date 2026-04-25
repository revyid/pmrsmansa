import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function GET(req: Request) {
  try {
    const session = await auth()
    if (!session || !session.user || !session.user.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const payload = await getPayload({ config: configPromise })
    
    // Find if user already exists in public-users
    const result = await payload.find({
      collection: 'public-users',
      where: {
        email: {
          equals: session.user.email
        }
      },
      limit: 1,
    })

    let publicUser = result.docs[0]

    // If not, create them
    if (!publicUser) {
      publicUser = await payload.create({
        collection: 'public-users',
        data: {
          name: session.user.name || 'Unknown',
          email: session.user.email,
          avatarUrl: session.user.image || '',
          password: Math.random().toString(36).slice(-10) + Math.random().toString(36).slice(-10),
        }
      })
    } else {
      // Update avatar or name if changed
      if (publicUser.avatarUrl !== session.user.image || publicUser.name !== session.user.name) {
        publicUser = await payload.update({
          collection: 'public-users',
          id: publicUser.id,
          data: {
            name: session.user.name || publicUser.name,
            avatarUrl: session.user.image || publicUser.avatarUrl
          }
        })
      }
    }

    return NextResponse.json({
      user: {
        id: publicUser.id,
        name: publicUser.name,
        email: publicUser.email,
        avatarUrl: publicUser.avatarUrl,
        bannedUntil: publicUser.bannedUntil,
        warningCount: publicUser.warningCount
      }
    })
  } catch (error) {
    console.error('Chat Sync Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

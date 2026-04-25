import type { CollectionConfig } from 'payload'

const BAD_WORDS = ['kasar', 'ngentot', 'bangsat', 'anjing', 'babi', 'goblok', 'tolol', 'memek', 'kontol']

function censorText(text: string) {
  let censored = text
  BAD_WORDS.forEach(word => {
    const regex = new RegExp(word, 'gi')
    censored = censored.replace(regex, '***')
  })
  return censored
}

export const ChatMessages: CollectionConfig = {
  slug: 'chat-messages',
  admin: {
    useAsTitle: 'pesan',
    group: 'Interaksi',
    defaultColumns: ['user', 'pesan', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => {
      // If not logged in, only see non-deleted messages
      if (!user) return { adminDeleted: { not_equals: true } }
      // Admins see everything
      if (user.collection === 'users') return true
      // Public users see non-deleted ones, PLUS their own deleted ones
      return {
        or: [
          { adminDeleted: { not_equals: true } },
          { user: { equals: user.id } }
        ]
      }
    },
    create: ({ req: { user } }) => Boolean(user),
    update: () => false, // Handled via custom API endpoints
    delete: () => false, // Hard delete disabled for REST, handled via custom endpoints or admin panel securely
  },
  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        // Auto-sensor
        if (data.pesan && operation === 'create') {
          const original = data.pesan
          data.pesan = censorText(data.pesan)

          // If text was censored and user is public, add violation
          if (original !== data.pesan && req.user && req.user.collection === 'public-users') {
            try {
              const u = await req.payload.findByID({ collection: 'public-users', id: req.user.id })
              const violations = (u.sensorViolationCount || 0) + 1
              const updates: any = { sensorViolationCount: violations }

              // Auto ban for 3 days if >= 5
              if (violations >= 5) {
                const banDate = new Date()
                banDate.setDate(banDate.getDate() + 3)
                updates.bannedUntil = banDate.toISOString()
                // reset violating count after ban so they can start fresh after 3 days
                updates.sensorViolationCount = 0 
              }

              await req.payload.update({
                collection: 'public-users',
                id: req.user.id,
                data: updates,
                overrideAccess: true,
              })
            } catch (e) {
              console.error('Error updating sensor violations', e)
            }
          }
        }
        
        if (operation === 'create' && req.user && !data.user) {
          data.user = req.user.id
        }
        
        return data
      }
    ],
    afterRead: [
      ({ doc, req }) => {
        // If message was deleted by admin, only return the "admin message" as content
        // unless requested by an internal payload generic admin
        if (doc.adminDeleted && (!req.user || req.user.collection !== 'users')) {
          doc.pesan = `Pesan ini telah dihapus oleh admin.`
        }
        return doc
      }
    ]
  },
  fields: [
    { 
      name: 'user', 
      type: 'relationship', 
      relationTo: 'public-users', 
      required: true,
      label: 'Pengirim',
      admin: {
        condition: () => false,
      }
    },
    { 
      name: 'pesan', 
      type: 'textarea', 
      required: true, 
      maxLength: 500 
    },
    {
      name: 'adminDeleted',
      type: 'checkbox',
      defaultValue: false,
      label: 'Dihapus Paksa Admin',
      admin: {
        description: 'Jika dicentang, pesan ini akan diganti pesannya untuk author asli, dan tidak terlihat oleh yang lain.',
      }
    },
    {
      name: 'adminDeleteReason',
      type: 'text',
      label: 'Alasan Hapus',
      admin: {
        condition: (data) => data.adminDeleted === true
      }
    }
  ],
  timestamps: true,
}

import type { CollectionConfig } from 'payload'

export const ChatReports: CollectionConfig = {
  slug: 'chat-reports',
  admin: {
    useAsTitle: 'reason',
    group: 'Interaksi',
    defaultColumns: ['reporter', 'reportedUser', 'status', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => user?.collection === 'users', // Hanya admin internal bisa baca
    create: () => false, // Dibuat via custom API Next.js setelah verify session
    update: ({ req: { user } }) => user?.collection === 'users',
    delete: ({ req: { user } }) => user?.collection === 'users',
  },
  hooks: {
    afterChange: [
      async ({ doc, req, previousDoc, operation }) => {
        // Jika admin mengubah status menjadi 'reviewed_warned'
        if (operation === 'update' && doc.status === 'reviewed_warned' && previousDoc.status !== 'reviewed_warned') {
          try {
            // Berikan warning ke reportedUser
            const u = await req.payload.findByID({ collection: 'public-users', id: doc.reportedUser })
            const warnings = (u.warningCount || 0) + 1
            const updates: any = { warningCount: warnings }

            // Auto ban for 7 days if >= 3
            if (warnings >= 3) {
              const banDate = new Date()
              banDate.setDate(banDate.getDate() + 7)
              updates.bannedUntil = banDate.toISOString()
              updates.warningCount = 0 // reset so they start fresh after 7 days
            }

            await req.payload.update({
              collection: 'public-users',
              id: doc.reportedUser,
              data: updates,
              overrideAccess: true,
            })
          } catch (e) {
            console.error('Failed to issue warning', e)
          }
        }
      }
    ]
  },
  fields: [
    {
      name: 'reporter',
      type: 'relationship',
      relationTo: 'public-users',
      required: true,
      label: 'Pelapor',
      admin: { readOnly: true }
    },
    {
      name: 'reportedUser',
      type: 'relationship',
      relationTo: 'public-users',
      required: true,
      label: 'Admin/User yang Dilaporkan',
      admin: { readOnly: true }
    },
    {
      name: 'message',
      type: 'relationship',
      relationTo: 'chat-messages',
      required: true,
      label: 'Pesan Terkait',
      admin: { readOnly: true }
    },
    {
      name: 'reason',
      type: 'text',
      required: true,
      label: 'Alasan Report',
      admin: { readOnly: true }
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: [
        { label: 'Menunggu Review', value: 'pending' },
        { label: 'Telah Direview & Diberi Peringatan (+1 Warning)', value: 'reviewed_warned' },
        { label: 'Telah Direview & Diabaikan (Invalid)', value: 'reviewed_ignored' },
      ],
      label: 'Status Eksekusi'
    }
  ],
  timestamps: true,
}

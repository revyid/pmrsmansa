import type { CollectionConfig } from 'payload'

export const PublicUsers: CollectionConfig = {
  slug: 'public-users',
  admin: {
    useAsTitle: 'name',
    group: 'Pengguna',
  },
  auth: {
    useAPIKey: true,
  },
  access: {
    read: () => true,
    create: () => true, // Publik bisa daftar
    update: ({ req: { user } }) => {
      // User hanya dapat mengupdate akun mereka sendiri
      return user ? { id: { equals: user.id } } : false
    },
    delete: ({ req: { user } }) => {
      // Hanya Admin/Editor yg bs hapus (nanti bisa dicek role nya, sementara di return false)
      if (user?.collection === 'users') return true
      return false
    },
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Nama Tampilan',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
      label: 'Email Google',
    },
    {
      name: 'avatarUrl',
      type: 'text',
      label: 'URL Avatar',
    },
    {
      name: 'warningCount',
      type: 'number',
      defaultValue: 0,
      label: 'Jumlah Peringatan (Warning)',
      admin: {
        description: 'Jika mencapai 3, user otomatis di-ban 7 hari.',
      }
    },
    {
      name: 'sensorViolationCount',
      type: 'number',
      defaultValue: 0,
      label: 'Pelanggaran Sensor Kata',
      admin: {
        description: 'Jika mencapai 5, user otomatis di-ban 3 hari.',
      }
    },
    {
      name: 'bannedUntil',
      type: 'date',
      label: 'Di-ban Sampai Waktu',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        }
      }
    },
  ],
}

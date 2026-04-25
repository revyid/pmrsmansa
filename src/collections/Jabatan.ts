import { CollectionConfig } from 'payload'

export const Jabatan: CollectionConfig = {
  slug: 'jabatan',
  admin: {
    useAsTitle: 'nama',
    group: 'Organisasi',
    defaultColumns: ['nama', 'hirarki'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'nama',
      type: 'text',
      required: true,
      label: 'Nama Jabatan (Misal: Ketua Umum, Anggota)',
    },
    {
      name: 'hirarki',
      type: 'number',
      required: true,
      defaultValue: 99,
      admin: {
        description: 'Peringkat hierarki dari atas ke bawah untuk keperluan mengurutkan Struktur di Website. (1 = Paling Atas, 99 = Anggota biasa)',
      }
    }
  ],
}

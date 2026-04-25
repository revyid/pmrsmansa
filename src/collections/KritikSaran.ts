import type { CollectionConfig } from 'payload'

export const KritikSaran: CollectionConfig = {
  slug: 'kritik-saran',
  admin: {
    useAsTitle: 'nama',
    group: 'Interaksi',
    defaultColumns: ['nama', 'kategori', 'pesan', 'status', 'createdAt'],
  },
  access: {
    read: () => true,
    create: () => true,
  },
  fields: [
    { name: 'nama', type: 'text', required: true, label: 'Nama Pengirim' },
    { name: 'email', type: 'text', label: 'Email (opsional)' },
    {
      name: 'kategori',
      type: 'select',
      required: true,
      options: [
        { label: '💡 Saran', value: 'saran' },
        { label: '📝 Kritik', value: 'kritik' },
        { label: '❓ Pertanyaan', value: 'pertanyaan' },
        { label: '🙏 Apresiasi', value: 'apresiasi' },
      ],
    },
    { name: 'pesan', type: 'textarea', required: true, label: 'Isi Pesan' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'baru',
      options: [
        { label: 'Baru', value: 'baru' },
        { label: 'Dibaca', value: 'dibaca' },
        { label: 'Dibalas', value: 'dibalas' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'balasan',
      type: 'textarea',
      label: 'Balasan Admin',
      admin: {
        description: 'Balasan ini akan dilihat publik jika status diubah ke Dibalas.',
      },
    },
  ],
  timestamps: true,
}

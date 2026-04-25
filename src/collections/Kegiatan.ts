import type { CollectionConfig } from 'payload'

export const Kegiatan: CollectionConfig = {
  slug: 'kegiatan',
  admin: {
    useAsTitle: 'judul',
    group: 'Konten',
    defaultColumns: ['judul', 'tanggal', 'lokasi', 'status'],
  },
  access: { read: () => true },
  fields: [
    { name: 'judul', type: 'text', required: true },
    { name: 'slug', type: 'text', unique: true, index: true, admin: { position: 'sidebar' } },
    { name: 'deskripsi', type: 'textarea', label: 'Ringkasan Singkat' },
    { name: 'konten', type: 'textarea', label: 'Konten Lengkap (Markdown)' },
    { name: 'tanggal', type: 'date', required: true },
    { name: 'lokasi', type: 'text', label: 'Lokasi Kegiatan' },
    { name: 'thumbnail', type: 'upload', relationTo: 'media' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'published',
      options: [
        { label: 'Published', value: 'published' },
        { label: 'Draft', value: 'draft' },
      ],
    },
  ],
}

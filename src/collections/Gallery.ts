import type { CollectionConfig } from 'payload'

export const Gallery: CollectionConfig = {
  slug: 'gallery',
  admin: {
    useAsTitle: 'judul',
    group: 'Konten',
    defaultColumns: ['judul', 'kategori', 'tanggal', 'status'],
  },
  access: { read: () => true },
  fields: [
    { name: 'judul', type: 'text', required: true, label: 'Judul Album' },
    { name: 'deskripsi', type: 'textarea', label: 'Deskripsi Album' },
    { name: 'kategori', type: 'text', label: 'Kategori (cth: Latihan, Lomba, Baksos)' },
    { name: 'tanggal', type: 'date', label: 'Tanggal Kegiatan' },
    {
      name: 'images',
      type: 'array',
      label: 'Foto-foto',
      minRows: 1,
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'caption', type: 'text', label: 'Keterangan (opsional)' },
      ],
    },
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

import type { CollectionConfig } from 'payload'

export const MateriPMR: CollectionConfig = {
  slug: 'materi-pmr',
  admin: {
    useAsTitle: 'judul',
    defaultColumns: ['judul', 'kategori', 'status', 'publishedDate'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'judul',
      label: 'Judul',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'kategori',
      label: 'Kategori',
      type: 'relationship',
      relationTo: 'kategori-materi',
      hasMany: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'thumbnail',
      label: 'Thumbnail',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'konten',
      label: 'Konten (Markdown)',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Tulis konten dalam format Markdown. Mendukung heading, bold, italic, list, link, dan gambar.',
      },
    },
    {
      name: 'images',
      label: 'Gambar Konten',
      type: 'array',
      admin: {
        description: 'Upload gambar yang digunakan dalam konten markdown. Gunakan URL gambar yang muncul setelah upload.',
      },
      fields: [
        {
          name: 'image',
          label: 'Gambar',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          label: 'Keterangan',
          type: 'text',
        },
      ],
    },
    {
      name: 'penulis',
      label: 'Penulis',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedDate',
      label: 'Tanggal Publish',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
    {
      name: 'seoParams',
      type: 'group',
      admin: {
        position: 'sidebar',
      },
      fields: [
        { name: 'metaDesc', type: 'textarea', label: 'Meta Description (SEO)' },
        { name: 'videoEmbed', type: 'text', label: 'YouTube Embed ID/URL (Opsional)' }
      ]
    }
  ],
}

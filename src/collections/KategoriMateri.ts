import { CollectionConfig } from 'payload'

export const KategoriMateri: CollectionConfig = {
  slug: 'kategori-materi',
  admin: {
    useAsTitle: 'nama',
    group: 'Sistem',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'nama',
      type: 'text',
      required: true,
      label: 'Nama Kategori',
    },
    {
      name: 'slug',
      type: 'text',
      label: 'URL Slug',
      admin: { position: 'sidebar' },
      hooks: {
        beforeValidate: [
          ({ data }) => {
            if (data?.nama) {
              return data.nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
            }
          }
        ]
      }
    }
  ],
}

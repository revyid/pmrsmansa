import type { CollectionConfig } from 'payload'

export const Struktur: CollectionConfig = {
  slug: 'struktur',
  admin: {
    useAsTitle: 'periode',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'periode',
      label: 'Periode',
      type: 'text',
      required: true,
      admin: {
        placeholder: 'Contoh: 2025/2026',
      },
    },
    {
      name: 'isActive',
      label: 'Periode Aktif',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Centang jika ini periode yang sedang berjalan',
      },
    },
    {
      name: 'pembina',
      label: 'Pembina',
      type: 'group',
      fields: [
        {
          name: 'nama',
          label: 'Nama Pembina',
          type: 'text',
          required: true,
        },
        {
          name: 'foto',
          label: 'Foto',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
    {
      name: 'positions',
      label: 'Jabatan',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'jabatan',
          type: 'relationship',
          relationTo: 'jabatan',
          required: true,
          admin: {
            description: 'Pilih role dari master data Jabatan',
          },
        },
        {
          name: 'nama',
          label: 'Nama',
          type: 'text',
          required: true,
        },
        {
          name: 'foto',
          label: 'Foto',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}

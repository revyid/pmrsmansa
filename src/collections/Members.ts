import { CollectionConfig } from 'payload'

export const Members: CollectionConfig = {
  slug: 'members',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'nis', 'jabatan', 'status'],
    group: 'Organisasi',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Nama Lengkap',
    },
    {
      name: 'nis',
      type: 'text',
      label: 'Nomor Induk Siswa (NIS)',
      admin: {
        placeholder: 'Contoh: 12345678',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'kelas',
          type: 'text',
          label: 'Kelas',
        },
        {
          name: 'agama',
          type: 'select',
          label: 'Agama',
          options: [
            { label: 'Islam', value: 'islam' },
            { label: 'Kristen', value: 'kristen' },
            { label: 'Katolik', value: 'katolik' },
            { label: 'Hindu', value: 'hindu' },
            { label: 'Buddha', value: 'buddha' },
            { label: 'Konghucu', value: 'konghucu' },
          ]
        },
        {
          name: 'golonganDarah',
          type: 'select',
          label: 'Golongan Darah',
          options: [
            { label: 'A', value: 'A' },
            { label: 'B', value: 'B' },
            { label: 'AB', value: 'AB' },
            { label: 'O', value: 'O' },
          ]
        }
      ]
    },
    {
      name: 'foto',
      type: 'upload',
      relationTo: 'media',
      label: 'Foto Profil',
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Keanggotaan',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'jabatan',
                  type: 'relationship',
                  relationTo: 'jabatan',
                  required: true,
                },
                {
                  name: 'divisi',
                  type: 'select',
                  options: [
                    { label: 'PMR', value: 'pmr' },
                    { label: 'UKS', value: 'uks' },
                  ],
                },
              ]
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'status',
                  type: 'select',
                  required: true,
                  defaultValue: 'aktif',
                  options: [
                    { label: 'Aktif', value: 'aktif' },
                    { label: 'Alumni', value: 'alumni' },
                  ],
                },
                {
                  name: 'tanggalBergabung',
                  type: 'date',
                  label: 'Tanggal Bergabung',
                  admin: {
                    date: { pickerAppearance: 'dayOnly' }
                  }
                }
              ]
            }
          ]
        },
        {
          label: 'Informasi Tambahan',
          fields: [
            {
              name: 'riwayatMedis',
              type: 'textarea',
              label: 'Riwayat Penyakit (Opsional)',
              admin: {
                description: 'Data ini penting karena ini adalah relawan PMR/UKS.'
              }
            },
            {
              name: 'instagram',
              type: 'text',
              label: 'Instagram URL',
              admin: {
                placeholder: 'https://instagram.com/handle'
              }
            }
          ]
        }
      ]
    }
  ],
}

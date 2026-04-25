import type { CollectionConfig } from 'payload'

export const Jadwal: CollectionConfig = {
  slug: 'jadwal',
  admin: {
    useAsTitle: 'kegiatan',
    group: 'Konten',
    defaultColumns: ['kegiatan', 'tanggal', 'waktuMulai', 'lokasi', 'status'],
  },
  access: { read: () => true },
  fields: [
    { name: 'kegiatan', type: 'text', required: true, label: 'Nama Kegiatan' },
    { name: 'tanggal', type: 'date', required: true },
    { name: 'waktuMulai', type: 'text', label: 'Waktu Mulai (cth: 08:00)' },
    { name: 'waktuSelesai', type: 'text', label: 'Waktu Selesai (cth: 12:00)' },
    { name: 'lokasi', type: 'text' },
    { name: 'keterangan', type: 'textarea' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'upcoming',
      options: [
        { label: '🟡 Akan Datang', value: 'upcoming' },
        { label: '🟢 Sedang Berlangsung', value: 'berlangsung' },
        { label: '✅ Selesai', value: 'selesai' },
        { label: '❌ Dibatalkan', value: 'dibatalkan' },
      ],
    },
  ],
}

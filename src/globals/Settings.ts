import { GlobalConfig } from 'payload'

export const Settings: GlobalConfig = {
  slug: 'settings',
  admin: {
    group: 'Sistem',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identitas & Branding',
          fields: [
            {
              name: 'logoUtama',
              type: 'upload',
              relationTo: 'media',
              label: 'Logo Kustom (Opsional)',
              admin: {
                description: 'Jika dibiarkan kosong, sistem akan menggunakan logo teks default.',
              }
            },
            {
              name: 'sekolahName',
              type: 'text',
              label: 'Nama Sekolah / Organisasi',
              defaultValue: 'SMAN 1 Muara Bungo',
              required: true,
            },
            {
              name: 'namaWebsite',
              type: 'text',
              label: 'Nama Website (ditampilkan di Navbar)',
              defaultValue: 'PMR SMAN 1',
            },
            {
              name: 'alamat',
              type: 'textarea',
              label: 'Alamat Lengkap',
            },
            {
              name: 'kontak',
              type: 'group',
              fields: [
                { name: 'email', type: 'text', label: 'Alamat Email Resmi' },
                { name: 'telepon', type: 'text', label: 'No. Telepon / WhatsApp' },
              ]
            }
          ]
        },
        {
          label: 'Tema Visual',
          fields: [
            {
              name: 'tema',
              type: 'select',
              label: 'Pilih Tema Website',
              defaultValue: 'merah-klasik',
              options: [
                { label: '🔴 PMR Merah Klasik', value: 'merah-klasik' },
                { label: '🔵 Biru Profesional', value: 'biru-profesional' },
                { label: '🟢 Hijau Alam', value: 'hijau-alam' },
                { label: '🟣 Ungu Elegan', value: 'ungu-elegan' },
                { label: '🟡 Emas Prestasi', value: 'emas-prestasi' },
                { label: '🌊 Navy Formal', value: 'navy-formal' },
                { label: '🩵 Teal Modern', value: 'teal-modern' },
                { label: '🩷 Magenta Energik', value: 'magenta-energik' },
                { label: '⚪ Abu Minimalis', value: 'abu-minimalis' },
                { label: '🌑 Dark Professional', value: 'gelap-profesional' },
              ],
              admin: {
                description: 'Pilih satu dari 10 tema preset. Perubahan akan langsung diterapkan ke seluruh halaman.',
              }
            },
          ]
        },
        {
          label: 'Konten Hero',
          description: 'Kustomisasi isi bagian Hero (jumbotron/banner utama) di halaman depan.',
          fields: [
            {
              name: 'heroTagline',
              type: 'text',
              label: 'Tagline (Teks Kecil di Atas Judul)',
              defaultValue: 'Palang Merah Remaja SMAN 1 Bungo',
            },
            {
              name: 'heroTitle',
              type: 'textarea',
              label: 'Judul Utama Hero',
              defaultValue: 'Melayani dengan Hati, Berkarya untuk Sesama',
              admin: {
                description: 'Judul besar yang tampi di halaman depan.',
              },
            },
            {
              name: 'heroHighlight',
              type: 'text',
              label: 'Kata yang Di-highlight (Berwarna)',
              defaultValue: 'Sesama',
              admin: {
                description: 'Kata ini akan otomatis diganti warnanya menjadi warna primer tema.',
              },
            },
            {
              name: 'heroDescription',
              type: 'textarea',
              label: 'Deskripsi Hero',
              defaultValue: 'Organisasi kemanusiaan terdepan di tingkat sekolah yang berfokus pada pendidikan pertolongan pertama, kesehatan UKS, dan aksi kerelawanan sejati.',
            },
          ]
        },
        {
          label: 'Footer',
          fields: [
            {
              name: 'footerText',
              type: 'text',
              label: 'Teks Hak Cipta Footer',
              defaultValue: 'PMR SMAN 1 Muara Bungo. All Rights Reserved.',
            },
            {
              name: 'footerLinks',
              type: 'array',
              label: 'Link-link Footer',
              fields: [
                { name: 'label', type: 'text', required: true, label: 'Teks Label' },
                { name: 'url', type: 'text', required: true, label: 'URL Tujuan' },
              ]
            }
          ]
        },
        {
          label: 'Sosial Media',
          fields: [
            {
              name: 'sosmed',
              type: 'array',
              label: 'Daftar Link Sosial Media',
              fields: [
                { name: 'platform', type: 'text', required: true, label: 'Nama (Instagram, YouTube, dll)' },
                { name: 'url', type: 'text', required: true, label: 'URL Link' }
              ]
            }
          ]
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'metaDescription',
              type: 'textarea',
              label: 'Global Meta Description',
              admin: {
                description: 'Digunakan oleh mesin pencari seperti Google untuk mendeskripsikan web ini (maks 160 karakter).'
              }
            },
            {
              name: 'kataKunci',
              type: 'text',
              label: 'Meta Keywords',
              admin: {
                description: 'Pisahkan dengan koma. Contoh: pmr, sma, muara bungo, uks'
              }
            }
          ]
        }
      ]
    }
  ],
}

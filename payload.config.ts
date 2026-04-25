import sharp from 'sharp'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { buildConfig } from 'payload'
import path from 'path'
import { fileURLToPath } from 'url'
import { cloudinaryStorage } from 'payload-cloudinary'

import { Users } from './src/collections/Users'
import { Media } from './src/collections/Media'
import { Members } from './src/collections/Members'
import { Struktur } from './src/collections/Struktur'
import { MateriPMR } from './src/collections/MateriPMR'
import { MateriUKS } from './src/collections/MateriUKS'
import { KategoriMateri } from './src/collections/KategoriMateri'
import { Jabatan } from './src/collections/Jabatan'
import { Gallery } from './src/collections/Gallery'
import { Kegiatan } from './src/collections/Kegiatan'
import { Jadwal } from './src/collections/Jadwal'
import { ChatMessages } from './src/collections/ChatMessages'
import { KritikSaran } from './src/collections/KritikSaran'
import { PublicUsers } from './src/collections/PublicUsers'
import { ChatReports } from './src/collections/ChatReports'
import { Settings } from './src/globals/Settings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '| PMR SMAN 1 Bungo',
    },
  },
  collections: [
    Users, Media, Members, Struktur,
    MateriPMR, MateriUKS, KategoriMateri, Jabatan,
    Gallery, Kegiatan, Jadwal, ChatMessages, KritikSaran, PublicUsers, ChatReports,
  ],
  globals: [Settings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'src/payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  plugins: [
    cloudinaryStorage({
      config: {
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
        api_key: process.env.CLOUDINARY_API_KEY!,
        api_secret: process.env.CLOUDINARY_API_SECRET!,
      },
      collections: {
        media: true,
      },
    }),
  ],
})

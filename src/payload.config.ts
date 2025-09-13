// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'
import { Pages } from './collections/Page'
import { Tenants } from './collections/Tenants'
import { GlobalPages } from './collections/GlobalPages'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Tenants, Pages ,GlobalPages],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    multiTenantPlugin({
      tenantsSlug: 'tenants',
      collections: {
        pages: {},
        'global-pages': {
          isGlobal: true,
          tenantFieldOverrides: {
            validate: (value: any, options: any) => {
              if (options.collection?.isGlobal && !value) {
                return true
              }
              if (!value) {
                return options.req.t('validation:required')
              }
              return true
            },
            admin: {
              components: {
                Field: undefined, 
              },
            },
          },
        },
      } as any,
      useTenantsCollectionAccess: false,
      userHasAccessToAllTenants: () => true,
    }),
  ],
})

import type { CollectionConfig } from 'payload'

export const GlobalPages: CollectionConfig = {
  slug: 'global-pages',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
  ],
}

import 'server-only'
import { createClient } from 'next-sanity'
import { createImageUrlBuilder } from '@sanity/image-url'

const projectId = process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

if (!projectId) {
    throw new Error('Missing Sanity project ID. Set NEXT_PUBLIC_SANITY_PROJECT_ID in your environment.')
}

export const client = createClient({
    projectId,
    dataset,
    apiVersion: '2024-01-01',
    useCdn: false, // set to `false` to bypass the edge cache
})

const builder = createImageUrlBuilder(client)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) {
    return builder.image(source)
}

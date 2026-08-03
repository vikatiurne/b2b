import { createClient, type SanityClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'

// Main client for dynamic content
export const client: SanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
})

// Cached client for static content (categories, etc.)
export const cachedClient: SanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
  stega: false,
})

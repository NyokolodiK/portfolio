import { MetadataRoute } from 'next'
import { ALL_CASE_STUDY_IDS_QUERY } from '@/sanity/lib/queries'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.kagiso-nyokolodi.dev'
  const currentDate = new Date()
  let caseStudies: { id?: string }[] = []

  const projectId = process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  const dataset = process.env.SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET

  if (projectId && dataset) {
    const { client } = await import('@/sanity/lib/client')
    caseStudies = await client.fetch(ALL_CASE_STUDY_IDS_QUERY)
  }

  return [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/writing`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    ...caseStudies.flatMap((study) =>
      study.id
        ? [{
            url: `${baseUrl}/case-studies/${study.id}`,
            lastModified: currentDate,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
          }]
        : []
    ),
    {
      url: `${baseUrl}/work`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
  ]
}

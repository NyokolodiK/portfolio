import { groq } from 'next-sanity'

export const ALL_PROJECTS_QUERY = groq`*[_type == "project" && internal != true] | order(_createdAt desc) {
  _id,
  title,
  description,
  techStack,
  category,
  image,
  live,
  github,
  metrics
}`

export const ALL_CASE_STUDIES_QUERY = groq`*[_type == "caseStudy"] | order(date desc) {
  _id,
  "id": id.current,
  title,
  subtitle,
  description,
  content,
  problem,
  solution,
  constraints,
  options,
  decisions,
  outcomes,
  lessons,
  techStack,
  category,
  date,
  internal,
  impact,
  metrics,
  metricsNote
}`

export const CASE_STUDY_BY_ID_QUERY = groq`*[_type == "caseStudy" && id.current == $id][0] {
  _id,
  "id": id.current,
  title,
  subtitle,
  description,
  content,
  problem,
  solution,
  constraints,
  options,
  decisions,
  outcomes,
  lessons,
  techStack,
  category,
  date,
  internal,
  impact,
  metrics,
  metricsNote
}`

export const ALL_CASE_STUDY_IDS_QUERY = groq`*[_type == "caseStudy"] {
  "id": id.current
}`

export const ALL_SERVICES_QUERY = groq`*[_type == "service"] | order(number asc) {
  _id,
  number,
  title,
  description,
  icon,
  features
}`

export const PROFILE_QUERY = groq`*[_type == "profile"][0] {
  name,
  title,
  description,
  email,
  phone,
  location,
  stats,
  socials,
  "resumeUrl": resume.asset->url
}`

export const ALL_EXPERIENCE_QUERY = groq`*[_type == "experience"] | order(order asc) {
  company,
  position,
  duration
}`

export const ALL_EDUCATION_QUERY = groq`*[_type == "education"] | order(order asc) {
  institution,
  degree,
  duration
}`

export const ALL_SKILLS_QUERY = groq`*[_type == "skill"] | order(order asc) {
  title,
  iconName
}`

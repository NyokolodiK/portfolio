import { client, urlFor } from "@/sanity/lib/client";
import { ALL_PROJECTS_QUERY } from "@/sanity/lib/queries";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Public Projects",
  description: "Public side projects and experiments. Internal product work is documented as confidential case studies.",
};

// Revalidate every hour, or use 0 to always fetch live
export const revalidate = 3600;

export default async function ProjectsPage() {
  const projects = await client.fetch(ALL_PROJECTS_QUERY);

  // Pre-generate image URLs on the server so we don't need private env vars on the client
  const projectsWithUrls = projects.map((project: any) => ({
    ...project,
    imageUrl: project.image ? urlFor(project.image).url() : null
  }));

  return <ProjectGrid initialProjects={projectsWithUrls} />;
}

export type ProjectSlug = "sports-stats";

export type Project = {
  slug: ProjectSlug;
  /** Paths relative to public/, e.g. "/images/projects/sports-stats/home.png". The first one is used as the card cover. */
  images: string[];
  technologies: string[];
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "sports-stats",
    images: [],
    technologies: [],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

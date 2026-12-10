export type ProjectSlug = "sports-stats";

export type Project = {
  slug: ProjectSlug;
  /**
   * Paths relative to public/, e.g. "/images/projects/sports-stats/accueil.png".
   * The card cover uses the first image (the first three for phone screenshots).
   * Their captions live in the dictionaries, in the same order.
   */
  images: string[];
  /** "phone" for portrait mobile screenshots, "desktop" for landscape ones. */
  screenshotFormat: "phone" | "desktop";
  technologies: string[];
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "sports-stats",
    images: [
      "/images/projects/sports-stats/accueil.png",
      "/images/projects/sports-stats/defis-du-jour.png",
      "/images/projects/sports-stats/defis-collectifs.png",
      "/images/projects/sports-stats/choix-du-sport.png",
      "/images/projects/sports-stats/profil.png",
      "/images/projects/sports-stats/trophees.png",
      "/images/projects/sports-stats/classement-amis.png",
      "/images/projects/sports-stats/equipe.png",
      "/images/projects/sports-stats/fil-activites.png",
    ],
    screenshotFormat: "phone",
    technologies: ["TypeScript", "React", "Ionic", "Fastify", "PostgreSQL", "Redis", "RabbitMQ", "GitHub Actions"],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

import { projects, type Project } from "./projects";

export type WorkPreview = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  category?: string;
  date?: Project["date"];
  technologies: string[];
  href?: string;
};

function previewOf(project: Project): WorkPreview & { href: string } {
  return {
    id: project.slug,
    title: project.title,
    description: project.summary,
    image: project.cover.src,
    imageAlt: project.cover.alt,
    category: project.category,
    date: project.date,
    technologies: project.technologies,
    href: `/projects/${project.slug}`,
  };
}

const placeholders: WorkPreview[] = [1, 2, 3].map((slot) => ({
  id: `preview-${slot}`,
  title: `Project preview ${String(slot).padStart(2, "0")}`,
  description: "Project materials pending.",
  image: `/media/selected-work/preview-${slot}.webp`,
  technologies: [],
}));

export const archivePlaceholders = Array.from({ length: 10 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return { id: `archive-preview-${number}`, title: `Project preview ${number}`, number };
});

const featured = projects
  .filter((project) => project.featured || project.featuredOrder !== undefined)
  .sort((a, b) => (a.featuredOrder ?? Infinity) - (b.featuredOrder ?? Infinity))
  .slice(0, 3);

export const workPreviews = featured.length ? featured.map(previewOf) : placeholders;
export const archivePreviews = [...projects]
  .sort((a, b) => (a.archiveOrder ?? Infinity) - (b.archiveOrder ?? Infinity))
  .slice(0, 10)
  .map(previewOf);

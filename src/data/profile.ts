export type Media = { src: string; alt: string; width: number; height: number };

export const editorialPhotos: Partial<Record<"hero" | "workspace" | "introduction", Media>> = {};

type Profile = {
  name: string;
  firstNames: string;
  surname: string;
  education: string;
  focus: string;
  introduction: string;
  about: string;
  portrait?: Media;
  resume?: string;
  email?: string;
  links: { label: string; href: string; detail?: string }[];
};

export const profile: Profile = {
  name: "David Alfred Gludo",
  firstNames: "David Alfred",
  surname: "Gludo",
  education: "BS Information Technology",
  focus: "Business Analytics",
  introduction: "My portfolio follows what I’m learning about software, analytics, and data visualization.",
  about: "I’m pursuing a BS in Information Technology with a major in Business Analytics. I’m interested in software development, data visualization, and how both can help people make sense of information and make better decisions.",
  links: [],
};

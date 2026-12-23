export const scopes = ["Branding", "Web", "Marketing"] as const;
export type Scope = (typeof scopes)[number];

export const sectionOptions = [
  ["summary", "Summary"],
  ["branding", "Branding"],
  ["web", "Web"],
  ["film", "Brand Film · Marketing"],
  ["gallery", "Gallery"],
  ["credits", "Credits"],
] as const;
export type SectionKey = (typeof sectionOptions)[number][0];

export interface ProjectImage {
  src: string;
  alt: string;
  position?: string;
}

export interface Chapter {
  title: string;
  subtitle: string;
  description: string;
}

export interface PaletteColor {
  name: string;
  hex: string;
  text: string;
}

interface ProjectListing {
  slug: string;
  order: number;
  selected?: boolean;
  title: string;
  ko: string;
  client: string;
  year: number;
  scope: readonly Scope[];
  tone: string;
  thumbnail: ProjectImage;
}

export type ProjectEntry = Project | (ProjectListing & { detailPath: string });

export interface Project extends ProjectListing {
  period: string;
  device: string;
  toneFg: string;
  live?: string;
  heroFilm?: boolean;
  sections: readonly SectionKey[];
  summary: {
    overview: string;
    approach: string;
    concept: { en: string; ko: string };
    deliverables: readonly string[];
  };
  branding?: Chapter & {
    keyVisual?: ProjectImage;
    logo?: ProjectImage;
    application?: ProjectImage;
    palette: readonly PaletteColor[];
    typeface: string;
  };
  web?: Chapter & {
    desktop?: ProjectImage;
    mobile?: readonly ProjectImage[];
  };
  film?: {
    src: string;
    runtime: string;
    format: string;
    poster?: string;
    captions?: string;
    marketing: Chapter & {
      feed?: readonly ProjectImage[];
    };
  };
  gallery?: readonly ProjectImage[];
  credits?: readonly (readonly [role: string, name: string])[];
}

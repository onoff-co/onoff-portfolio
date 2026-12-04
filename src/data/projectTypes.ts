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

export interface Project {
  slug: string;
  order: number;
  selected?: boolean;
  title: string;
  ko: string;
  client: string;
  year: number;
  period: string;
  device: string;
  scope: readonly Scope[];
  tone: string;
  toneFg: string;
  live?: string;
  heroFilm?: boolean;
  thumbnail: ProjectImage;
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

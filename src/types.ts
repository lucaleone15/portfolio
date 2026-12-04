export type Language = 'fr' | 'en';

/** A project's logo, transparent, in a light-theme and a dark-theme version */
export interface ProjectLogo {
  src: string;
  srcDark: string;
  width: number;
  height: number;
  /** Height in px on a project card: the logo fitted in a 150 × 40 px frame, so compact and wide
      logos take the same room; at least 18 px, so that the very long ones stay readable */
  display: number;
}

export interface Project {
  id: string;
  kind: 'pro' | 'personal' | 'school-client' | 'school';
  /** Shown among the home page's featured projects */
  featured?: boolean;
  name: string;
  number: string;
  subtitle: string;
  year: string;
  /** Publication date of the project's page (YYYY-MM-DD), when set by hand */
  published?: string;
  category: string;
  hook?: string;
  badge?: string;
  summary: string;
  overview: string;
  imageUrl: string;
  stack: string[];
  accentColor?: string;
  accentColorDark?: string;
  logo?: ProjectLogo;
  video?: string;
}

export interface MyWork {
  description: string;
  image: string;
  /** `text` is an optional visible caption next to the icon; `label` is always the accessible name */
  links: { icon: string; label: string; text?: string; url: string }[];
  name: string;
  technologies: string[];
  url: string;
}

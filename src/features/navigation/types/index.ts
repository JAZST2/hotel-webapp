export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface FooterSection {
  heading: string;
  links: Array<{ label: string; href: string }>;
}

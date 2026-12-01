// Central place for brand + product content. Edit here, the UI updates everywhere.

export const brand = {
  name: "nova",
};

export const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", href: "#resources" },
  { label: "Company", href: "#company" },
];

export type Product = {
  code: string;
  name: string;
  tagline: string;
};

export const products: Product[] = [
  { code: "LMS", name: "Learning Management", tagline: "Courses, cohorts & certification" },
  { code: "CMS", name: "Content Management", tagline: "Publish everywhere, instantly" },
  { code: "CRM", name: "Customer Relationships", tagline: "Pipeline that updates itself" },
  { code: "AI", name: "AI Calling Agent", tagline: "Human-grade voice, 24/7" },
  { code: "MKT", name: "Marketing Automation", tagline: "Journeys that convert" },
  { code: "BI", name: "Analytics", tagline: "Every metric, one lens" },
];

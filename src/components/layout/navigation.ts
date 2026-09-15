export interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

export const mainNav: NavItem[] = [
  { label: "La Commune", href: "/la-commune" },
  {
    label: "Institution",
    children: [
      { label: "Présentation", href: "/institution" },
      { label: "Le Maire", href: "/institution/maire" },
      { label: "Organigramme", href: "/institution/organigramme" },
      { label: "Conseil municipal", href: "/institution/conseil-municipal" },
      { label: "Services", href: "/institution/services" },
    ],
  },
  { label: "Services", href: "/services" },
  { label: "Actualités", href: "/actualites" },
  { label: "Événements", href: "/agenda" },
  { label: "Projets", href: "/projets" },
  { label: "Documents", href: "/transparence/documents" },
  { label: "Contact", href: "/contact" },
];

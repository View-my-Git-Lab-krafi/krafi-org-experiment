import type { NavItem, NavGroup } from "../types/index.js";

// Primary navigation items
const primaryNav: NavItem[] = [
  {
    name: "Home",
    path: "/",
    icon: "home",
    priority: 1,
    mobile: true,
  },
  {
    name: "About",
    path: "/about/",
    icon: "user",
    priority: 2,
    mobile: true,
  },
  {
    name: "Blog",
    path: "/blog/",
    icon: "book-open",
    priority: 3,
    mobile: true,
    children: [
      {
        name: "All Posts",
        path: "/blog/",
        priority: 1,
      },
      {
        name: "By Category",
        path: "/category_and_tag/",
        priority: 2,
      },
      {
        name: "By Author",
        path: "/author/",
        priority: 3,
      },
    ],
  },
  {
    name: "Search",
    path: "/search/",
    icon: "search",
    priority: 4,
    mobile: true,
  },
  {
    name: "Categories",
    path: "/category_and_tag/",
    icon: "folder",
    priority: 5,
    mobile: true,
  },
  {
    name: "Resources",
    path: "/resources/",
    icon: "star",
    priority: 6,
    mobile: false,
  },
  {
    name: "Contact",
    path: "/contact/",
    icon: "mail",
    priority: 7,
    mobile: true,
  },
];

// Footer navigation items
const footerNav: NavItem[] = [
  {
    name: "Privacy Policy",
    path: "/privacy/",
    priority: 1,
  },
  {
    name: "Terms of Service",
    path: "/terms/",
    priority: 2,
  },
  {
    name: "Sitemap",
    path: "/sitemap.xml",
    priority: 3,
  },
];

// Social media links
const socialNav: NavItem[] = [
  {
    name: "GitLab",
    path: "https://gitlab.com/krafi/krafi-org",
    icon: "gitlab",
    external: true,
    priority: 1,
  },
  {
    name: "Telegram",
    path: "https://t.me/Kazi_ar_rafi",
    icon: "telegram",
    external: true,
    priority: 2,
  },
  {
    name: "YouTube",
    path: "https://youtube.com/@tech-info-with-krafi",
    icon: "youtube",
    external: true,
    priority: 3,
  },
  {
    name: "LinkedIn",
    path: "https://linkedin.com/in/yourusername",
    icon: "linkedin",
    external: true,
    priority: 4,
  },
];

// Navigation groups for organized structure
const navGroups: NavGroup[] = [
  {
    name: "Main Navigation",
    items: primaryNav,
    collapsible: false,
    defaultOpen: true,
  },
  {
    name: "Footer Links",
    items: footerNav,
    collapsible: true,
    defaultOpen: false,
  },
  {
    name: "Social Media",
    items: socialNav,
    collapsible: true,
    defaultOpen: false,
  },
];

// Main navigation export
const navData: NavItem[] = primaryNav;

// Additional exports for different navigation contexts
export { primaryNav, footerNav, socialNav, navGroups };

export default navData;

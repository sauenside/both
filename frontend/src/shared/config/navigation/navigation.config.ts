import {
  BadgeCheck,
  Briefcase,
  FolderTree,
  ListPlus,
  Newspaper,
  Package,
  Percent,
  Puzzle,
  Settings,
  Star,
  StickyNote,
  Store,
  Tags,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { ROUTES } from "@/shared/config/routes";

export type NavigationItem = {
  key: string;
  label: string;
  href: string;
  icon: LucideIcon;
  description?: string;
};

export type NavigationSection = {
  key: string;
  title: string;
  items: NavigationItem[];
};

export const NAVIGATION: NavigationSection[] = [
  {
    key: "catalog",
    title: "каталог",
    items: [
      {
        key: "menu",
        label: "меню",
        href: ROUTES.menu,
        icon: UtensilsCrossed,
      },
      {
        key: "categories",
        label: "категории",
        href: ROUTES.categories,
        icon: FolderTree,
      },
      {
        key: "products",
        label: "продукты",
        href: ROUTES.products,
        icon: Package,
      },
    ],
  },
  {
    key: "configuration",
    title: "характеристики и состав",
    items: [
      {
        key: "attributes",
        label: "атрибуты",
        href: ROUTES.attributes,
        icon: Tags,
      },
      {
        key: "modifiers",
        label: "модификаторы",
        href: ROUTES.modifiers,
        icon: ListPlus,
      },
      {
        key: "components",
        label: "компоненты",
        href: ROUTES.components,
        icon: Puzzle,
      },
    ],
  },
  {
    key: "marketing",
    title: "контент и маркетинг",
    items: [
      {
        key: "labels",
        label: "метки",
        href: ROUTES.labels,
        icon: BadgeCheck,
      },
      {
        key: "promotions",
        label: "акции",
        href: ROUTES.promotions,
        icon: Percent,
      },
      {
        key: "posts",
        label: "публикации",
        href: ROUTES.posts,
        icon: Newspaper,
      },
    ],
  },
  {
    key: "business",
    title: "бизнес",
    items: [
      {
        key: "businesses",
        label: "филиалы",
        href: ROUTES.businesses,
        icon: Store,
      },
      {
        key: "vacancies",
        label: "вакансии",
        href: ROUTES.vacancies,
        icon: Briefcase,
      },
      {
        key: "reviews",
        label: "отзывы",
        href: ROUTES.reviews,
        icon: Star,
      },
    ],
  },
  {
    key: "system",
    title: "система",
    items: [
      {
        key: "settings",
        label: "настройки",
        href: ROUTES.settings,
        icon: Settings,
      },
    ],
  },
];

export const findActive = (pathname: string) => {
  for (const section of NAVIGATION) {
    const item = section.items.find(
      ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
    );
    if (item) return { section, item };
  }
  return null;
};
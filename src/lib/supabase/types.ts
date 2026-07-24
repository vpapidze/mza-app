export type SiteSettings = {
  id: number;
  phone: string;
  phone_display: string;
  email: string;
  facebook: string;
  address_street: string;
  address_street_en: string;
  address_city: string;
  address_city_en: string;
  address_country: string;
  address_country_en: string;
  hours_weekday: string;
  hours_weekend: string;
  map_embed_query: string;
  updated_at?: string;
};

export type MenuItemRow = {
  id: string;
  section_id: string;
  name: string;
  description: string;
  price: string;
  tag: string | null;
  image_url: string | null;
  sort_order: number;
};

export type MenuSectionRow = {
  id: string;
  kicker: string;
  title: string;
  sort_order: number;
  menu_items?: MenuItemRow[];
};

export type MenuSectionView = {
  id: string;
  kicker: string;
  title: string;
  items: {
    id: string;
    name: string;
    desc: string;
    price: string;
    tag?: string;
    img?: string;
  }[];
};

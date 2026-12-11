export interface NavLinkItem {
  label: string;
  href: string;
  hasMegaMenu?: "preoccupations" | "solutions";
}

export interface MegaMenuCategory {
  title: string;
  anchorHref: string;
  items: {
    label: string;
    href: string;
  }[];
}

export interface FullscreenNavItem {
  index: string;
  label: string;
  href: string;
  menuKey?: "preoccupations" | "solutions";
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SiteConfig {
  brandName: string;
  brandWordmarkText: string;
  tagline: string;
  locationLabel: string;
  specialties: readonly string[];
  bookingUrl: string;
  bookingLabel: string;
  bookingMobileLabel: string;
  giftCardHref: string;
  giftCardLabel: string;
  contact: {
    email: string;
    phoneDisplay: string;
    phoneHref: string;
    addressLines: readonly string[];
    mapsUrl: string;
  };
  socials: readonly {
    label: string;
    href: string;
  }[];
  legalLinks: readonly {
    label: string;
    href: string;
  }[];
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    description: string;
    locale: string;
    siteUrl: string;
  };
}


/**
 * Represents an external professional or social link.
 */
export interface SocialLink {
  label: string;
  href: string;
}

/**
 * Default search engine metadata.
 */
export interface SEOConfig {
  description: string;
}

/**
 * Centralized configuration for portfolio identity,
 * branding, localization and professional links.
 *
 * Components should consume this configuration rather
 * than hardcoding personal information.
 */
export interface SiteConfig {
  name: string;
  initials: string;
  designation: string;
  tagline: string;
  introduction: string;
  language: string;
  locale: string;
  url?: string;
  seo: SEOConfig;
  links: readonly SocialLink[];
}
import type { NavigationItem } from "../types/navigation";

/**
 * Defines the primary sections of the engineering portfolio.
 * Display order is intentional.
 */
export const navigationItems: readonly NavigationItem[] = [
    {
        id: "projects",
        number: "01",
        title: "Projects",
        description: "Software built around real problems. Selected engineering work.",
        href: "/projects/",
        ctaLabel: "Explore projects",
    },
    {
        id: "writing",
        number: "02",
        title: "Writing",
        description: "Engineering decisions, architecture and practical insights.",
        href: "/writing/",
        ctaLabel: "Explore writing",
    },
    {
        id: "research",
        number: "03",
        title: "Research",
        description: "Research interests and academic publications.",
        href: "/research/",
        ctaLabel: "Explore research",
    },
    {
        id: "about",
        number: "04",
        title: "About & Experience",
        description: "Professional experience and education.",
        href: "/about/",
        ctaLabel: "About & experience",
    },
];
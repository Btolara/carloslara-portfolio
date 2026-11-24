export type CaseImage = {
  src: string;
  w: number;
  h: number;
  alt: string;
  wide?: boolean;
};

export type CaseStudy = {
  slug: string;
  title: string;
  anchor: string;
  hero: CaseImage;
  intro: string;
  meta: { label: string; value: string }[];
  problem: string;
  role: string;
  stance?: string;
  phases: {
    label: string;
    title: string;
    text: string;
    layout: "pair" | "phones";
    images: CaseImage[];
  }[];
  results: string[];
  next: { slug: string; title: string };
};

export const playground: CaseStudy = {
  slug: "playground-tv",
  title: "Playground TV",
  anchor: "Every child deserves to see the world in their own language.",
  hero: { src: "/work/playground-tv/hero.webp", w: 1780, h: 1040, alt: "Playground TV on tablet and phone" },
  intro:
    "Playground TV was more than a kids' entertainment app. It was cultural infrastructure for multilingual families. My job was to build the visual system that made that promise real.",
  meta: [
    { label: "Role", value: "Art Director" },
    { label: "Period", value: "2021 to 2023" },
    { label: "Disciplines", value: "Branding · UI Design · Motion · Campaign Direction" },
    { label: "Team", value: "Product · Marketing · DevOps" },
  ],
  problem:
    "Playground TV had content across many languages and cultures, but no unified visual language. As the product scaled, the absence of a design system became a real bottleneck. Teams communicated differently. The product felt fragmented. The multicultural promise wasn't visible in any single screen.",
  role:
    "The most important decision was not to start with communication. I started with the foundation: a design system that unified product, marketing and DevOps under one visual language. Without that base, any campaign would have been a surface layer over an inconsistent product.",
  phases: [
    {
      label: "Act 1 · 2021",
      title: "The foundation",
      text: "Brand book and design system. Typography, color, iconography, microinteractions. A shared language between design and development that reduced friction and deployment time.",
      layout: "pair",
      images: [
        { src: "/work/playground-tv/v1-before.webp", w: 1530, h: 960, alt: "Design system, before" },
        { src: "/work/playground-tv/v1-after.webp", w: 1530, h: 960, alt: "Design system, after" },
        { src: "/work/playground-tv/design-system.webp", w: 1530, h: 960, alt: "Design system shared by product, marketing and DevOps", wide: true },
      ],
    },
    {
      label: "Act 2 · 2022",
      title: "The visible promise",
      text: "Art direction for App Stores and Google Ads. We communicated the real value: 120+ shows, 20,000+ episodes, cartoons selected by language.",
      layout: "pair",
      images: [
        { src: "/work/playground-tv/appstores-1.webp", w: 1530, h: 960, alt: "App Store art direction, version 1" },
        { src: "/work/playground-tv/appstores-2.webp", w: 1530, h: 960, alt: "App Store art direction, version 2" },
      ],
    },
    {
      label: "Act 3 · 2023",
      title: "The human identity",
      text: "A trading cards campaign that turned an internal culture challenge into an award-winning piece. Each employee, a superhero. The brand was lived from the inside out.",
      layout: "pair",
      images: [
        { src: "/work/playground-tv/cards-1.webp", w: 1920, h: 972, alt: "Internal trading card mockup" },
        { src: "/work/playground-tv/cards-2.webp", w: 1920, h: 860, alt: "Trading cards for the whole team" },
      ],
    },
  ],
  results: [
    "Top 5 Kids Apps on the Apple App Store, multiple consecutive weeks",
    "5-star rating sustained",
    "90% average watch rate on Google Ads, 16,700+ views",
    "Gold, Hermes Creative Awards, Internal Communication Campaign",
  ],
  next: { slug: "storyplai", title: "Storyplai" },
};

export const storyplai: CaseStudy = {
  slug: "storyplai",
  title: "Storyplai",
  anchor: "For the first time, any child can be the hero of their own story.",
  hero: { src: "/work/storyplai/hero.webp", w: 1780, h: 1040, alt: "Storyplai story screen on a phone, with a boy and a girl on a beach" },
  intro:
    "Storyplai wasn't a storytelling app. It was the first time a child could insert their imagination into a story and watch it come to life. My job was to make that magic consistent, beautiful and scalable.",
  meta: [
    { label: "Role", value: "Art Director · Creative Lead" },
    { label: "Period", value: "2023" },
    { label: "Disciplines", value: "Branding · UI Design · New Technologies" },
    { label: "Client", value: "Playground TV" },
  ],
  problem:
    "Storyplai let every child customize not only the story, but how it looked: watercolor, 3D, anime, oil painting. In 2023 the technology behind it was inconsistent and hard to control. Making those images feel like one cohesive brand was the real problem. Without a system, magic becomes visual chaos.",
  role:
    "I made one decision that defined the project: new technologies would not replace creative judgment, they would amplify it. Every style was defined, researched and tested before it reached the product.",
  stance:
    "When everyone was generating fast, I chose to generate well. The difference between a generic output and a Storyplai illustration was a system of creative criteria, documented so the team could replicate it without me.",
  phases: [
    {
      label: "Phase 1",
      title: "The foundation",
      text: "Logo, color palette, typography. An identity strong enough to sit next to generated imagery without losing coherence.",
      layout: "pair",
      images: [
        { src: "/work/storyplai/logo.webp", w: 900, h: 506, alt: "Storyplai logo and app icon", wide: true },
      ],
    },
    {
      label: "Phase 2",
      title: "The style system",
      text: "Researched, tested and documented each style: watercolor, 3D, anime, oil painting. Briefs written with tone, references and clear boundaries.",
      layout: "phones",
      images: [
        { src: "/work/storyplai/story-1.webp", w: 750, h: 1688, alt: "Story screen" },
        { src: "/work/storyplai/story-2.webp", w: 750, h: 1688, alt: "Story screen" },
        { src: "/work/storyplai/story-3.webp", w: 750, h: 1688, alt: "Story screen" },
        { src: "/work/storyplai/settings.webp", w: 750, h: 1688, alt: "Story settings with graphic styles" },
      ],
    },
    {
      label: "Phase 3",
      title: "The full experience",
      text: "Audio narration and illustrations, integrated with UX and development. The experience had to feel magical, not technical. The child only sees their story.",
      layout: "pair",
      images: [
        { src: "/work/storyplai/screens-1.webp", w: 1200, h: 675, alt: "Storyplai app screens" },
        { src: "/work/storyplai/screens-2.webp", w: 1200, h: 675, alt: "Storyplai app screens" },
      ],
    },
  ],
  results: [
    "4+ visual styles documented as a replicable system",
    "One of the first consumer products to apply New Technologies with consistent brand criteria",
    "Zero perceived visual inconsistencies, it read as hand-crafted illustration",
    "1 documented creative system delivered to the technical team to scale independently",
  ],
  next: { slug: "playground-tv", title: "Playground TV" },
};

export const SITE_CONFIG = {
  brandName: "GetOpus",
  tagline: "Your On-Demand Creative Partner",
  domain: "getopus.in",
  shortPitch:
    "GetOpus helps businesses with video editing and graphic design work. We find the right creative professionals and manage everything from start to finish.",
  corePromise:
    "You tell us what you need. We find the right creative person and manage the work from start to finish.",
  mission:
    "To make professional creative services more accessible, organised and reliable for businesses.",
  vision:
    "To build a trusted creative services ecosystem that connects businesses with the right creative talent while simplifying how creative work gets done.",
  brandStory:
    '"Opus" is a Latin word associated with a work or piece of art. The GetOpus logo inspiration comes from a magnifying glass used by the founder\'s grandfather in the diamond industry to inspect small details in diamonds—representing precision, attention to detail, and the value of every piece of work.',
  description:
    "GetOpus is a managed creative services partner that helps businesses, brands, and marketing agencies get video editing and social media design done from brief to final delivery.",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/#services" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Contact", href: "/contact" },
  ],
  /**
   * REFERENCE & CONTACT CHANNELS
   * Confirmed domain & Instagram from GetOpus brief (Section 17).
   * Email and WhatsApp remain editable placeholders until confirmed.
   */
  contactChannels: [
    {
      id: "instagram",
      label: "Instagram",
      value: "@getopus.in",
      displayNote: "Official GetOpus Instagram handle",
      href: "https://instagram.com/getopus.in",
      isPlaceholder: false,
    },
    {
      id: "website",
      label: "Website",
      value: "getopus.in",
      displayNote: "Primary GetOpus web domain",
      href: null as string | null,
      isPlaceholder: false,
    },
    {
      id: "email",
      label: "Business Email",
      value: "Email placeholder — confirm studio inbox",
      displayNote: "Update in src/config/site.ts once confirmed",
      href: null as string | null,
      isPlaceholder: true,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "WhatsApp placeholder — confirm business number",
      displayNote: "Update in src/config/site.ts once confirmed",
      href: null as string | null,
      isPlaceholder: true,
    },
  ],
} as const;

export const MARQUEE_PHRASES = [
  "YOUTUBE EDITING",
  "INSTAGRAM REELS",
  "CAROUSEL POSTS",
  "INSTAGRAM STORIES",
  "STATIC CREATIVES",
  "MANAGED DELIVERY",
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortCategory: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  accentType: "timeline" | "waveform" | "carousel" | "stories" | "static";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "youtube-editing",
    number: "01",
    title: "YouTube Video Editing (Long-Form)",
    shortCategory: "YouTube editing",
    subtitle: "Structured narrative & retention pacing",
    description:
      "Editing longer YouTube videos, including footage selection, cuts and sequencing, transitions, colour correction, audio enhancement, text and subtitles, intro/outro and basic motion graphics.",
    deliverables: [
      "Footage selection & sequencing",
      "Colour & audio polish",
      "Subtitles & motion graphics",
    ],
    accentType: "timeline",
  },
  {
    id: "instagram-reels",
    number: "02",
    title: "Instagram Reels (Short-Form Video)",
    shortCategory: "Reels",
    subtitle: "Platform-ready vertical storytelling",
    description:
      "Short-form video editing for social platforms, including pacing, captions/subtitles, transitions, sound synchronisation, effects, basic motion graphics and platform-ready formatting.",
    deliverables: [
      "Hook pacing & transitions",
      "Dynamic captions & SFX",
      "Platform-ready 9:16 exports",
    ],
    accentType: "waveform",
  },
  {
    id: "carousel-posts",
    number: "03",
    title: "Carousel Posts",
    shortCategory: "Carousel posts",
    subtitle: "Multi-slide clarity & swipe momentum",
    description:
      "Multi-slide social media designs for educational, promotional and informational content, brand storytelling, and product or service showcases.",
    deliverables: [
      "Educational & brand decks",
      "Product/service showcases",
      "Consistent typography systems",
    ],
    accentType: "carousel",
  },
  {
    id: "instagram-stories",
    number: "04",
    title: "Instagram Stories",
    shortCategory: "Stories",
    subtitle: "Timely, high-clarity campaign frames",
    description:
      "Story designs for promotions, product or event announcements, offers, campaigns, updates and brand communication.",
    deliverables: [
      "Campaign & offer sequences",
      "Event & launch announcements",
      "On-brand 9:16 story layouts",
    ],
    accentType: "stories",
  },
  {
    id: "static-posts",
    number: "05",
    title: "Static Social Media Posts",
    shortCategory: "Static posts",
    subtitle: "Single-frame brand authority",
    description:
      "Single-image social creatives such as announcements, promotional graphics, quotes, product/service highlights and other brand-aligned posts.",
    deliverables: [
      "Announcements & promos",
      "Product/service highlights",
      "Quote & brand graphics",
    ],
    accentType: "static",
  },
];

export type PortfolioCategory =
  | "All"
  | "YouTube editing"
  | "Reels"
  | "Carousel posts"
  | "Stories"
  | "Static posts";

export interface PortfolioItem {
  id: string;
  title: string;
  serviceCategory: Exclude<PortfolioCategory, "All">;
  sampleBadge: string;
  formatLabel: string;
  duration: string;
  image: string;
  shortDescription: string;
  creativeApproach: string;
  deliverables: string[];
  timelineBeats: { time: string; label: string }[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "sample-youtube-feature",
    title: "Founder Breakdown — Long-Form YouTube Cut",
    serviceCategory: "YouTube editing",
    sampleBadge: "Studio Sample",
    formatLabel: "16:9 YouTube Edit",
    duration: "11:40",
    image: "/images/portfolio-documentary.jpg",
    shortDescription:
      "Full long-form edit featuring curated A-roll selection, clean chapter transitions, balanced audio mastering, and branded intro/outro motion.",
    creativeApproach:
      "Built from multi-angle raw footage into a tight narrative arc with subtle colour grading, readable chapter titles, and tasteful lower-thirds.",
    deliverables: [
      "Footage Selection & Cuts",
      "Colour & Audio Enhancement",
      "Text, Subtitles & Intro/Outro",
    ],
    timelineBeats: [
      { time: "00:00", label: "Hook cold open & branded title card" },
      { time: "02:18", label: "Core breakdown with clean B-roll inserts" },
      { time: "07:45", label: "Chapter transition & animated callouts" },
      { time: "11:40", label: "Polished outro & end-screen lockup" },
    ],
  },
  {
    id: "sample-reels-pack",
    title: "High-Retention Reel Sequence",
    serviceCategory: "Reels",
    sampleBadge: "Studio Sample",
    formatLabel: "9:16 Instagram Reel",
    duration: "00:44",
    image: "/images/portfolio-shortform.jpg",
    shortDescription:
      "Rhythmic short-form vertical cut pairing crisp caption styling, sound synchronisation, and subtle motion accents for mobile feeds.",
    creativeApproach:
      "Engineered to land the opening premise cleanly in the first two seconds, followed by tight jump-cuts, beat-synced SFX, and legible safe-zone subtitles.",
    deliverables: [
      "Fast-Paced Sequencing",
      "Captions & Subtitles",
      "Sound Sync & Effects",
    ],
    timelineBeats: [
      { time: "00:00", label: "Opening hook & bold subtitle emphasis" },
      { time: "00:10", label: "Beat-synced transition & motion accent" },
      { time: "00:28", label: "Visual proof & pace shift" },
      { time: "00:44", label: "Clean closing loop frame" },
    ],
  },
  {
    id: "sample-podcast-youtube",
    title: "Multi-Cam Podcast Episode Finishing",
    serviceCategory: "YouTube editing",
    sampleBadge: "Self-Initiated Sample",
    formatLabel: "16:9 Podcast Video",
    duration: "28:15",
    image: "/images/portfolio-podcast.jpg",
    shortDescription:
      "Long-form conversational episode edited for visual clarity with multi-camera switching, dialogue cleanup, and highlight overlays.",
    creativeApproach:
      "Balanced camera cuts around natural speaking cadence while enhancing vocal warmth and adding clean visual hierarchy for key takeaways.",
    deliverables: [
      "Multi-Cam Sequencing",
      "Audio Cleanup & Leveling",
      "Basic Motion Graphics",
    ],
    timelineBeats: [
      { time: "00:00", label: "Teaser clip & episode intro" },
      { time: "04:20", label: "Two-shot dialogue pacing" },
      { time: "16:50", label: "Key insight graphic overlay" },
      { time: "28:15", label: "Closing summary & callout" },
    ],
  },
  {
    id: "sample-carousel-system",
    title: "Editorial Brand Carousel Framework",
    serviceCategory: "Carousel posts",
    sampleBadge: "Studio Sample",
    formatLabel: "4:5 Multi-Slide Deck",
    duration: "08 Slides",
    image: "/images/portfolio-brandfilm.jpg",
    shortDescription:
      "Multi-slide educational and brand storytelling carousel crafted with crisp typographic hierarchy, structured whitespace, and swipe flow.",
    creativeApproach:
      "Designed so every slide resolves one clear idea while pulling the viewer naturally into the next card—built for saves and brand recall.",
    deliverables: [
      "Cover Hook Slide",
      "Structured Story Slides",
      "Export-Ready Carousel Set",
    ],
    timelineBeats: [
      { time: "SLIDE 01", label: "High-contrast headline cover" },
      { time: "SLIDE 03", label: "Problem framing & visual anchor" },
      { time: "SLIDE 06", label: "Step-by-step breakdown grid" },
      { time: "SLIDE 08", label: "Brand signature & CTA frame" },
    ],
  },
  {
    id: "sample-stories-campaign",
    title: "Product Launch Story Sequence",
    serviceCategory: "Stories",
    sampleBadge: "Self-Initiated Sample",
    formatLabel: "9:16 Story Series",
    duration: "05 Frames",
    image: "/images/hero-studio.jpg",
    shortDescription:
      "Cohesive five-frame Instagram Story campaign designed for launch announcements, limited-time offers, and interactive sticker placement.",
    creativeApproach:
      "Structured with native Story safe margins so polls, link stickers, and CTA taps fit cleanly without covering headline typography.",
    deliverables: [
      "Announcement Frames",
      "Offer & Promo Cards",
      "Safe-Zone Interactive Layout",
    ],
    timelineBeats: [
      { time: "FRAME 01", label: "Teaser visual & launch countdown" },
      { time: "FRAME 02", label: "Feature highlight & visual zoom" },
      { time: "FRAME 04", label: "Offer details & clarity card" },
      { time: "FRAME 05", label: "Direct action link prompt" },
    ],
  },
  {
    id: "sample-static-creative",
    title: "Minimalist Brand Announcement Static",
    serviceCategory: "Static posts",
    sampleBadge: "Studio Sample",
    formatLabel: "1:1 / 4:5 Static Creative",
    duration: "Single Frame",
    image: "/images/about-studio.jpg",
    shortDescription:
      "High-contrast single-image creative built for brand announcements, service highlights, and editorial quote cards.",
    creativeApproach:
      "Pairs disciplined visual balance with refined brand typography so a single frame communicates authority instantaneously in busy feeds.",
    deliverables: [
      "Brand-Aligned Layout",
      "Feed-Ready Aspect Ratios",
      "Typography & Visual Polish",
    ],
    timelineBeats: [
      { time: "LAYER 01", label: "Atmospheric dark canvas & grid" },
      { time: "LAYER 02", label: "Primary visual focal point" },
      { time: "LAYER 03", label: "Editorial headline lockup" },
      { time: "LAYER 04", label: "Brand mark & subtle border" },
    ],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Tell us what you need.",
    description:
      "Share your deliverables, references, quantity, expected timeline, and brand direction.",
    detail:
      "You don't need to write an agency RFP—just tell us what you're trying to ship and when you need it.",
  },
  {
    number: "02",
    title: "We find the right creative professional.",
    description:
      "We match your brief with a vetted specialist from our network based on skills and availability.",
    detail:
      "No sorting through dozens of freelancer profiles or guessing who actually fits your aesthetic.",
  },
  {
    number: "03",
    title: "We manage the work and communication.",
    description:
      "Briefs, timelines, progress updates, and coordination all flow through one managed process.",
    detail:
      "GetOpus remains your single point of contact—keeping production moving without chasing threads.",
  },
  {
    number: "04",
    title: "We check the output and coordinate feedback.",
    description:
      "Every piece is reviewed against your brief before delivery, and revisions are handled smoothly.",
    detail:
      "Quality checks catch pacing, typography, audio, and formatting details before files ever reach your inbox.",
  },
  {
    number: "05",
    title: "You receive the final work.",
    description:
      "Polished, platform-ready files delivered on schedule—ready to publish.",
    detail:
      "Consistent quality you can rely on for one-off sprints or recurring monthly content pipelines.",
  },
] as const;

export const WHY_PILLARS = [
  {
    title: "One point of contact",
    description:
      "Clients communicate with GetOpus instead of independently coordinating multiple freelancers across scattered chats.",
  },
  {
    title: "Right creative professional",
    description:
      "GetOpus identifies a suitable creative specialist based on your specific brief, visual style, skills, and availability.",
  },
  {
    title: "Managed workflow",
    description:
      "Briefs, communication, timelines, and feedback are coordinated inside one structured, accountable process.",
  },
  {
    title: "Quality checks",
    description:
      "Every deliverable is reviewed against the agreed requirements and brand standards before it is sent to you.",
  },
  {
    title: "Flexible support",
    description:
      "Approach GetOpus for single one-time projects or ongoing creative production as your needs evolve.",
  },
  {
    title: "Simpler coordination",
    description:
      "Businesses and agencies spend far less time searching for, briefing, and managing different creative professionals.",
  },
] as const;

export const TARGET_CUSTOMERS = [
  {
    label: "Businesses",
    title: "Small & growing businesses",
    description:
      "Teams that need regular social media content without hiring full-time in-house production staff.",
  },
  {
    label: "Brands",
    title: "Modern consumer & B2B brands",
    description:
      "Brands looking for dependable video editing, graphic design, and cohesive visual storytelling.",
  },
  {
    label: "Agencies",
    title: "Marketing & digital agencies",
    description:
      "Agencies needing reliable execution support to scale client video and social deliverables smoothly.",
  },
  {
    label: "Creators",
    title: "Founders & personal brands",
    description:
      "Founders and creators who want consistent, high-craft content output without managing editors daily.",
  },
] as const;

export const ENGAGEMENT_OPTIONS = [
  {
    badge: "Option 01",
    title: "One-Time Projects",
    description:
      "Ideal when you have a defined launch, campaign, flagship YouTube video, or batch of social creatives with a clear scope and timeline.",
    highlights: [
      "Clear deliverables & agreed deadline",
      "Managed talent matching & quality check",
      "Custom quoted based on project scope",
    ],
  },
  {
    badge: "Option 02",
    title: "Ongoing Creative Support",
    description:
      "Built for brands, businesses, and agencies with recurring monthly video editing and social design needs that benefit from consistent style and continuity.",
    highlights: [
      "Predictable workflow & single point of contact",
      "Cohesive visual style across every deliverable",
      "Tailored capacity matched to your cadence",
    ],
  },
] as const;

export const FAQS = [
  {
    question: "How is GetOpus different from a freelance marketplace or directory?",
    answer:
      "GetOpus is a managed creative services partner, not a directory. You don't browse profiles or manage freelancers yourself—you send us your brief, and we match the right creative professional, coordinate execution, run quality checks, and deliver the final files.",
  },
  {
    question: "What services does GetOpus currently offer?",
    answer:
      "Our initial core services cover YouTube video editing (long-form), Instagram Reels (short-form video), Carousel posts, Instagram Stories, and Static social media posts.",
  },
  {
    question: "Why aren't prices listed on the website?",
    answer:
      "Creative requirements vary widely by video length, editing complexity, design volume, and turnaround expectations. We scope and quote each project transparently after reviewing your brief so you only pay for what your project actually needs.",
  },
  {
    question: "Can marketing agencies work with GetOpus for client execution?",
    answer:
      "Yes. Marketing and digital agencies are one of our core partner groups—we provide dependable execution support across video editing and social media design with structured quality checks before delivery.",
  },
  {
    question: "Can I book GetOpus for a single project before committing ongoing?",
    answer:
      "Yes. You can start with a clearly scoped one-time project or paid trial deliverable to experience our workflow and quality standards before moving into ongoing support.",
  },
  {
    question: "How do revisions and feedback work?",
    answer:
      "Every deliverable goes through an internal GetOpus quality check against your brief first. Once shared with you, we collect your feedback in one place and coordinate agreed revisions smoothly until final delivery.",
  },
] as const;

export const TIMELINE_OPTIONS = [
  "Within 3–5 days",
  "1–2 weeks",
  "This month",
  "Ongoing / Recurring",
  "Flexible",
] as const;

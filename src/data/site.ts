// Facts shared by every variant. The A/B/C test compares design and tone, so
// anything factual (years, companies, prices, quotes) lives here once and every
// variant renders the same values.

export const person = {
  name: 'Zeyad Gasser',
  handle: 'zeyad-37',
  initials: 'ZG',
  title: 'Staff / Principal Android Engineer',
  base: 'Barcelona',
  timezone: 'CET',
  years: 13, // Counted from the first Android work, Jul 2013 (master CV).
  companies: ['Trainline', 'Hopper', 'WellTech'],
  stack: ['Kotlin', 'KMP', 'Compose'],
  email: 'zeyad.gasser@gmail.com',
};

// Umami Cloud (free Hobby plan). Leave the id empty to turn tracking off.
export const analytics = {
  umamiWebsiteId: '60580981-9d59-4b02-ab62-44c1292a0f0b',
};

export const links = {
  linkedin: 'https://www.linkedin.com/in/zeyad-gasser/',
  github: 'https://github.com/Zeyad-37',
  medium: 'https://medium.com/@zeyad.gasser',
  cv: 'https://www.linkedin.com/in/zeyad-gasser/', // TODO(Zeyad): link a CV PDF.
  // TODO(Zeyad): replace with a Cal.com or Calendly link once it exists.
  booking: '#contact',
};

export type Work = {
  key: string;
  title: string;
  role?: string;
  summary: string;
  highlights?: string[];
  tags: string[];
  href: string;
  image?: string;
  imageAlt?: string;
  caseStudy?: CaseStudy;
};

// A case study page at /work/<key>/. Facts come from the master CV.
export type CaseStudy = {
  company: string;
  period: string;
  where: string;
  context: string;
  role: string;
  did: string[];
  results: string[];
  stack: string[];
};

export const work: Work[] = [
  {
    key: 'trainline',
    title: 'Trainline Android chapter',
    role: 'Principal Android Engineer · 2023–25',
    summary:
      'Led the 45-engineer Android chapter across the 10 squads behind an app with 27 million active customers, and wrote the two-year roadmap that moved the booking flow to Clean Architecture, MVI and Server-Driven UI.',
    // Crash-free and build numbers are marked "needs a baseline" in the master CV.
    highlights: [
      'Crash-free rate up from 91% to 99.9%, test coverage from 48% to 91%',
      '5x faster builds for 10+ product teams with Develocity and Gradle build cache tuning',
      'Started a postmortem process across the chapter',
    ],
    tags: ['Kotlin', 'MVI', 'SDUI'],
    href: '/work/trainline/',
    caseStudy: {
      company: 'Trainline',
      period: 'Feb 2023 – Feb 2025',
      where: 'Barcelona, hybrid',
      context:
        "Trainline is Europe's rail and coach ticketing platform. Its Android app is built by 10 squads, 9 product and 1 platform, and in FY25 it had 27 million active customers: people who bought at least once in 12 months.",
      role:
        'Principal Android Engineer, leading the Android chapter: the 45 Android engineers working across those 10 squads. I reported to the Director of Engineering.',
      did: [
        'Wrote the two-year Android roadmap and led the chapter through it, moving the booking flow to Clean Architecture, MVI and Server-Driven UI.',
        'Sped up builds for 10+ product teams with Develocity, Gradle build cache tuning and real-time build-health dashboards.',
        'Introduced a postmortem process across the chapter.',
        'Mentored engineers in the chapter, one of whom was promoted from Mid to Senior.',
      ],
      // TODO(Zeyad): these three are marked "needs a baseline" in the master CV. Confirm before launch.
      results: [
        'Crash-free rate up from 91% to 99.9%',
        'Test coverage up from 48% to 91%',
        'Builds 5x faster for 10+ product teams',
      ],
      stack: ['Kotlin', 'Clean Architecture', 'MVI', 'Server-Driven UI', 'Gradle', 'Develocity'],
    },
    image: '/images/work-trainline.webp',
    imageAlt:
      'Illustration of modular train carriages linked by arrows along a winding track, representing a modular app architecture.',
  },
  {
    key: 'welltech',
    title: 'WellTech KMP app',
    role: 'Staff KMP Engineer · 2025–26',
    summary:
      'Took a Kotlin Multiplatform app from prototypes to the App Store and Google Play, and brought AI-assisted engineering into the team.',
    highlights: ['Everything but the UI shared between Android and iOS', 'Claude Code rolled out with guidelines and CI review bots'],
    tags: ['KMP', 'Claude Code'],
    href: '/work/welltech/',
    caseStudy: {
      company: 'WellTech',
      period: 'Apr 2025 – Jun 2026',
      where: 'Barcelona, remote · freelance',
      context: 'A Kotlin Multiplatform and Android team of 10, taking a new consumer app from prototype to the public app stores.',
      role: 'Staff KMP Engineer, as a freelancer.',
      did: [
        'Took the app from high-fidelity prototypes to beta testers and then the public App Store and Google Play, shaped by user feedback.',
        'Shared everything except the UI between Android and iOS with Kotlin Multiplatform.',
        'Introduced Claude Code to the engineering team, with written guidelines and reference configurations for KMP development.',
        'Built the agent setup end to end: parallel agents in Git worktrees, permission policies, separate authentication profiles, and GitHub Actions jobs that respond to pull request review comments.',
      ],
      results: [
        'Shipped to the App Store and Google Play',
        'One shared codebase for Android and iOS, apart from the UI',
        'AI-assisted workflow adopted by the team',
      ],
      stack: ['Kotlin Multiplatform', 'Android', 'iOS', 'Claude Code', 'GitHub Actions'],
    },
  },
  {
    key: 'hopper',
    title: 'Hopper Homes',
    role: 'Lead Android Engineer · 2022',
    summary:
      'Started the Android team for Hopper Homes, a new product line inside Hopper, from zero: hired and onboarded 9 engineers and set its process and engineering standards.',
    highlights: ['Shipped the MVP in 6 months with design and product', 'Grew to 1,000 daily bookings in its first year'],
    tags: ['Android', '0 → 1', 'Hiring'],
    href: '/work/hopper/',
    caseStudy: {
      company: 'Hopper',
      period: 'Jan – Dec 2022',
      where: 'Barcelona, remote',
      context:
        'Hopper is a travel booking app. Hopper Homes was a new product line inside it, and it started without an Android team.',
      role: 'Lead Android Engineer for Hopper Homes, responsible for building the team and shipping the Android app.',
      did: [
        'Hired and onboarded 9 engineers to build the Hopper Homes Android team from zero.',
        "Set up the team's agile process and engineering standards.",
        'Worked with design and product to define and ship the MVP.',
      ],
      results: ['MVP shipped within 6 months', '1,000 daily bookings in the first year', '9 engineers hired and onboarded'],
      stack: ['Kotlin', 'Android', 'Hiring', 'Team building'],
    },
    image: '/images/work-hopper.webp',
    imageAlt:
      'Illustration of a rising line chart with a paper plane beside a grid of UI components, representing a new product growing from zero.',
  },
  {
    key: 'flux',
    title: 'Flux & KMP Playground',
    summary: 'Open-source Flow-based MVI pattern and Kotlin Multiplatform experiments.',
    tags: ['Kotlin', 'KMP'],
    href: 'https://github.com/Zeyad-37/Flux',
    image: '/images/work-flux.webp',
    imageAlt:
      'Illustration of a shared hexagonal core connected to a tablet and a desktop screen, representing Kotlin Multiplatform shared code.',
  },
];

export type Service = { title: string; summary: string; price: string };

// TODO(Zeyad): prices come from the design samples. Confirm before launch.
export const services: Service[] = [
  {
    title: 'Mobile apps for Android & iOS',
    summary: 'Your app built end to end, native or Kotlin Multiplatform, with the backend and APIs behind it, through to the App Store and Google Play.',
    price: 'fixed quote per project',
  },
  {
    title: 'Desktop apps & backends',
    summary: 'macOS, Windows and Linux apps with Compose Multiplatform, sharing code with your mobile app, plus the backend they run on.',
    price: 'fixed quote per project',
  },
  { title: 'Fractional / Staff Android lead', summary: 'Senior technical leadership 2–3 days a week.', price: 'from €6,500 / month' },
  { title: 'Architecture consulting', summary: 'Modularization, MVI and Compose migration roadmaps.', price: 'from €999 / day' },
  { title: 'KMP migration', summary: 'Share business logic across Android and iOS, incrementally and safely.', price: 'scoped per project' },
  { title: 'Code & architecture audit', summary: 'A two-week review with a prioritized action plan.', price: '€4,800 fixed' },
  { title: 'Mentoring & coaching', summary: '1:1 for seniors stepping into staff roles.', price: '€180 / session' },
  { title: 'Speaking & workshops', summary: 'Kotlin, KMP and architecture talks for teams and conferences.', price: 'on request' },
];

export const process = [
  { title: 'Discover', summary: 'A free call to understand the team, codebase and goals.' },
  { title: 'Assess', summary: 'Read the code, talk to engineers, map the real constraints.' },
  { title: 'Deliver', summary: 'Hands-on with the team: pairing, reviews, decisions written down.' },
  { title: 'Hand over', summary: 'The team owns it. I leave documentation, not dependency.' },
];

// TODO(Zeyad): confirm these are real recommendations you're happy to quote.
export const testimonials = [
  {
    quote:
      'The impact he had on moving the Android platform to a better place — from app architecture to community initiatives — was very tangible.',
    by: 'Engineering leader, Trainline',
  },
  {
    quote: 'He has led by example and shown his peers how to be effective as both a developer and a tech lead.',
    by: 'Former colleague',
  },
];

// TODO(Zeyad): replace profile links with the exact article URLs.
export const writing = [
  { title: 'Flux: a Flow-based MVI pattern for multi-module Android apps', where: 'Medium', href: links.medium },
  { title: 'Surface-level learning is holding your team back', where: 'LinkedIn', href: links.linkedin },
  { title: 'Notes from my Kotlin Multiplatform playground', where: 'GitHub', href: links.github },
];

export const about =
  "I'm an Android and Kotlin Multiplatform engineer who cares as much about how a team works as how the code compiles. In 13 years I've gone from leading three developers in Bogotá to leading Trainline's 45-engineer Android chapter, co-founded Glovo's Android Platform team, and built Hopper Homes' Android team from zero. Egyptian, based in Barcelona. I write about Kotlin and architecture, and wrote RxRedux, an open-source MVI library featured in Android Weekly.";

export type Role = { company: string; role: string; years: string; summary: string };

// From the master CV (dates as on LinkedIn).
export const experience: Role[] = [
  {
    company: 'WellTech',
    role: 'Staff KMP Engineer (freelance)',
    years: '2025–26',
    summary:
      'Took a Kotlin Multiplatform app from prototypes to the public app stores, sharing everything but the UI between Android and iOS, and brought Claude Code into the team’s workflow.',
  },
  {
    company: 'Trainline',
    role: 'Principal Android Engineer',
    years: '2023–25',
    summary: 'Led the 45-engineer Android chapter and its two-year architecture roadmap.',
  },
  {
    company: 'Hopper',
    role: 'Lead Android Engineer',
    years: '2022',
    summary: 'Built the Hopper Homes Android team from zero to 1,000 daily bookings.',
  },
  {
    company: 'Glovo',
    role: 'Android Tech Lead, then Android Platform Tech Lead',
    years: '2018–21',
    summary:
      'Led 14 Android developers through the move to MVI, then co-founded the Android Platform team and cut release time by 86%.',
  },
  {
    company: 'Earlier',
    role: 'Globant, Rappi, Accenture and others',
    years: '2013–18',
    summary: 'Android lead and engineer in Bogotá, Cairo and Barcelona.',
  },
];

export const variants = ['editorial', 'engineering'] as const;
export type Variant = (typeof variants)[number];

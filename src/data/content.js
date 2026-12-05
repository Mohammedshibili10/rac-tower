/**
 * Single source of truth for every word on the site.
 *
 * The copy here is reproduced verbatim from the client brief — components read
 * from this file and never inline their own wording, so the text can be edited
 * in one place without touching layout.
 *
 * Items written as "Title. Description." in the brief are split into
 * { term, detail } so the design can weight the two halves differently.
 * Rejoining term + " " + detail reproduces the original line exactly.
 */

/* ==========================================================================
 * NOT FROM THE BRIEF — the only such strings on the site.
 *
 * The waitlist form cannot work without validation and confirmation wording,
 * keyboard users need a skip link, and the 3D scroll experience needs a cue
 * telling first-time visitors to scroll. Everything else on the page is the
 * brief's own copy, verbatim. These are gathered here, apart from the real
 * content, so they are easy to review, reword or delete.
 * ======================================================================== */
export const ui = {
  skipLink: 'Skip to content',
  scrollHint: 'Scroll',
  menuOpen: 'Menu',
  menuClose: 'Close',
  immersive: {
    scrollContinue: 'Scroll to continue',
    floorPrefix: 'Floor',
    floorSuffix: 'Who It Supports',
    closingLine: 'One tower. Every stage of the journey.',
  },
  process: {
    stepPrefix: 'Step',
    stepJoiner: 'of',
  },
  errors: {
    name: 'Please enter your name.',
    email: 'Please enter your email.',
    emailInvalid: 'Please enter a valid email address.',
    interest: 'Please choose one option.',
  },
  success: 'Thank you.',
  submitAnother: 'Submit another response',
}

/* --------------------------------------------------------------------------
 * Contact details were not supplied in the brief (it said "Insert:" there).
 * These are PLACEHOLDERS — replace before launch.
 * ----------------------------------------------------------------------- */
export const contact = {
  address: 'RAC Tower, Calicut, Kerala, India',
  fullAddress: 'RAC Tower, Calicut, Kerala 673001, India',
  phone: '+91 808 649 9444',
  phoneHref: 'tel:+918086499444',
  email: 'connect@racpartners.in',
  emailHref: 'mailto:connect@racpartners.in',
  hours: 'Mon – Sat · 9:00 AM – 7:00 PM',
  note: 'Opening Soon',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/rac_global/' },
    { label: 'LinkedIn', href: 'https://in.linkedin.com/company/racstartup' },
  ],
}

export const seo = {
  home: {
    title: 'RAC Tower | Premium Business Destination in Calicut',
    description:
      'RAC Tower is a 45,000 sq. ft. business destination in Calicut bringing workspaces, creative studios, event halls, hospitality and a startup program under one roof.',
  },
  overview: {
    title: 'About RAC Tower | A Complete Professional Destination',
    description:
      'RAC Tower is a 10-floor, professionally managed environment in Calicut built for how business actually happens, from focused work to hosting and recovery.',
  },
}

export const hero = {
  headline: 'RAC Tower',
  subHeadline: 'PREMIUM BUSINESS DESTINATION',
  heroLine: 'Where Business Takes Its Place.',
  paragraph:
    "More than a corporate address, RAC Tower is a destination built around the many dimensions of business. It’s where businesses work, ideas develop and opportunities take shape. RAC Tower brings together workspaces, corporate offices, innovation facilities, event spaces, hospitality and wellness under one address in Calicut.",
  secondaryParagraph:
    'Serving as the corporate headquarters of RAC, it also welcomes businesses and professionals looking for a place to work, connect and grow.',
  primaryCta: 'Book a Visit',
  secondaryCta: 'Explore the Tower',
}

export const overview = {
  eyebrow: 'RAC Tower',
  title: 'A Complete Destination for Business.',
  body:
    'RAC Tower is a 45,000+ sq. ft., 10-floor business destination designed around the evolving needs of modern businesses. Bringing together workspaces, creative facilities, corporate offices, event spaces, hospitality and wellness, it offers a setting where businesses can work, create, connect and grow.',
  figures: [
    { value: '45,000+ sq. ft.', label: 'Total Built-up Area' },
    { value: '10 Floors', label: 'Dedicated Business Spaces' },
    { value: '300+ Workstations', label: 'For Professionals and Teams' },
  ],
}

export const positioning = {
  title: "What RAC Tower Is (and Isn't)",
  isLabel: 'RAC Tower Is',
  isNotLabel: 'RAC Tower Is Not',
  rows: [
    { is: 'A professionally managed business destination', isNot: 'Just a co-working space' },
    { is: 'A structured system built for business', isNot: 'A passive facility' },
    {
      is: 'A complete environment: work, create, host, recover',
      isNot: 'A single-purpose office building',
    },
    { is: 'A launchpad for startups', isNot: 'A founder-only club' },
    { is: 'Open to businesses beyond RAC', isNot: 'An internal RAC office only' },
    { is: 'A long-term operating base', isNot: 'A short-term rental setup' },
    { is: 'The corporate headquarters of RAC', isNot: 'Just a corporate address' },
  ],
  floorPrompt: {
    question: "What's on each floor?",
    subtitle: 'Walk through all ten floors.',
    cta: 'See All Floors',
  },
  closingLine:
    "RAC Tower isn't a place you rent a desk in. It's a place your business operates from.",
}

export const whyDifferent = {
  eyebrow: 'Why RAC Tower',
  title: 'Why Is RAC Tower Different',
  items: [
    {
      term: 'Professionally managed.',
      detail: 'The tower runs on defined systems, SOPs and reporting structures, not just access to space.',
    },
    {
      term: 'Built for more than desks.',
      detail: 'Studios, labs, a convention hall, wellness spaces and rooftop dining sit alongside the workspaces.',
    },
    {
      term: 'Open beyond RAC.',
      detail: "It is RAC's headquarters, and it welcomes other businesses, teams and professionals.",
    },
    {
      term: 'A launchpad for startups.',
      detail: 'The RAC Startup Program gives founders a Growth Manager and a structured roadmap.',
    },
    {
      term: 'An operating base.',
      detail: 'It is designed for businesses that want to operate from here, not only visit.',
    },
  ],
}

export const gallery = {
  eyebrow: 'Gallery',
  title: 'See the Tower Before You Visit.',
  intro: 'A look at the spaces, studios and corners that make up RAC Tower.',
  items: [
    {
      label: 'Exterior',
      caption: 'RAC Tower, Calicut.',
      src: '/assets/tower-night.jpg',
      alt: 'RAC Tower exterior illuminated at night in Calicut',
    },
    {
      label: 'Interiors',
      caption: 'Spaces designed for work, conversation and everything in between.',
      src: '/images/work-discussion.jpg',
      alt: 'Collaborative interior spaces at RAC Tower',
    },
    {
      label: 'Office and Workstations',
      caption: 'Desks and offices for individuals, teams and leadership.',
      src: '/images/work-coworking.webp',
      alt: 'Open-plan workstations and private offices',
    },
    {
      label: 'Studios and Labs',
      caption: 'Studios for content, labs for technology.',
      src: '/images/create-branding-studio.webp',
      alt: 'Creative production studio and technology labs',
    },
    {
      label: 'Convention Hall',
      caption: 'Room for pitches, launches and large gatherings.',
      src: '/images/host-convention.jpg',
      alt: '100-seater convention hall for pitches and events',
    },
    {
      label: 'Wellness and Recreation',
      caption: 'Fitness, calm and play within the same building.',
      src: '/images/recharge-gym.jpg',
      alt: 'Wellness, fitness and recreation facilities',
    },
    {
      label: 'Rooftop and Cafe',
      caption: 'Eat, meet and take a break.',
      src: '/images/recharge-restaurant.jpg',
      alt: 'Rooftop dining and Richersip Cafe',
    },
  ],
  prompt: 'Want to see it for real?',
  cta: 'Schedule a Visit',
}

export const contactSection = {
  eyebrow: 'Get in Touch',
  title: 'Find Your Place in the Tower.',
  intro:
    "Whether you're exploring workspace, planning an event or want to join our startup program, send us a message.",
  findUsLabel: 'Find Us',
  reachUsLabel: 'Reach Us',
  followLabel: 'Follow RAC Tower',
  enquiryTab: 'Enquiry Form',
  visitTab: 'Book a Visit',
  enquiry: {
    interests: [
      'Workspace',
      'Startup Program',
      'Event or venue booking',
      'Studios and labs',
      'Visit or tour',
      'Other',
    ],
    fields: {
      name: 'Full name',
      phone: 'Phone',
      email: 'Email',
      company: 'Company (optional)',
      interest: "I'm interested in",
      message: 'Message',
    },
    cta: 'Send Enquiry',
  },
  visit: {
    intro: 'See the spaces in person. Choose a date and our team will arrange a walkthrough.',
    fields: {
      name: 'Name',
      phone: 'Phone',
      date: 'Preferred date',
      time: 'Preferred time',
      purpose: 'Purpose of visit',
    },
    cta: 'Book a Visit',
  },
}

export const facilities = {
  title: 'Facilities',
  groups: [
    {
      id: 'work',
      name: 'Work Space',
      intro: 'A range of work settings designed to accommodate individuals, growing teams and established businesses.',
      image: '/images/work-open-plan.jpg',
      alt: 'Open-plan floor of workstations under linear lighting',
      gallery: [
        { src: '/images/work-offices.jpg', alt: 'Private offices behind glass partitions' },
        { src: '/images/work-boardroom.jpg', alt: 'Executive boardroom with a city view' },
        { src: '/images/work-discussion.jpg', alt: 'An informal discussion over laptops' },
      ],
      items: [
        { term: '300+ Workstations', detail: 'Dedicated workstations for individuals and teams.' },
        { term: 'Private Offices', detail: 'Enclosed workspaces for businesses that need their own setting.' },
        { term: 'Executive Workspaces', detail: 'Professional office environments for leadership and senior teams.' },
        { term: 'Meeting Rooms', detail: 'Dedicated spaces for team discussions and business meetings.' },
        { term: 'Conference Rooms', detail: 'Settings for formal meetings, presentations and discussions.' },
        { term: 'Discussion Areas', detail: 'Shared spaces for quick conversations and collaborative thinking.' },
      ],
    },
    {
      id: 'create',
      name: 'Create',
      intro: 'Dedicated facilities for content production, creative work, brand development and technology-led activities.',
      image: '/images/create-video.jpg',
      alt: 'A cinema camera on a lit video-production set',
      gallery: [
        { src: '/images/create-podcast.jpg', alt: 'Broadcast microphone in a podcast studio' },
        { src: '/images/create-edit.jpg', alt: 'A video edit timeline on screen' },
        { src: '/images/create-studio.jpg', alt: 'A production and recording desk' },
      ],
      items: [
        { term: 'Podcast Studios', detail: 'Purpose-built spaces for recording podcasts and audio content.' },
        { term: 'Video Production Facilities', detail: 'Spaces equipped for video shoots and content production.' },
        { term: 'Interview Spaces', detail: 'Dedicated settings for interviews and recorded conversations.' },
        { term: 'Branding & Creative Facilities', detail: 'Workspaces that support creative development and brand-building activities.' },
        { term: 'Technology-Focused Workspaces', detail: 'Environments designed for technology-driven projects and innovation.' },
      ],
    },
    {
      id: 'host',
      name: 'Meet & Host',
      intro: 'Spaces that bring people together from focused boardroom discussions to larger professional gatherings.',
      image: '/images/host-convention.jpg',
      alt: 'A full convention hall facing a presentation screen',
      gallery: [
        { src: '/images/host-roundtable.jpg', alt: 'Round-table hall set for a session' },
        { src: '/images/work-boardroom.jpg', alt: 'Boardroom set for a leadership discussion' },
        { src: '/images/work-discussion.jpg', alt: 'A working session in progress' },
      ],
      items: [
        { term: '100-Seater Convention Hall', detail: 'A dedicated venue for conventions, presentations and large gatherings.' },
        { term: '40-Seater Round-Table Hall', detail: 'An interactive setting for discussions, meetings and group sessions.' },
        { term: 'Corporate Event Spaces', detail: 'Venues for business events, launches and professional occasions.' },
        { term: 'Workshop Facilities', detail: 'Spaces suited for training sessions, workshops and knowledge-sharing activities.' },
        { term: 'Presentation Facilities', detail: 'Settings equipped to support professional presentations and demonstrations.' },
        { term: 'Leadership Discussion Spaces', detail: 'Dedicated environments for strategic conversations and executive meetings.' },
        { term: 'Professional Gathering Areas', detail: 'Spaces that encourage networking and interaction among professionals.' },
      ],
    },
    {
      id: 'recharge',
      name: 'Recharge & Connect',
      intro: 'Beyond the workday, RAC Tower offers recreational, wellness and hospitality facilities that add another dimension to the workplace experience.',
      image: '/images/recharge-restaurant.jpg',
      alt: 'A warmly lit rooftop restaurant interior',
      gallery: [
        { src: '/images/recharge-gym.jpg', alt: 'A workout in the gym' },
        { src: '/images/recharge-cafe.jpg', alt: 'The Richersip Cafe' },
        { src: '/images/recharge-gaming.jpg', alt: 'A gaming zone set up for breaks' },
      ],
      items: [
        { term: 'Gym', detail: 'A dedicated space to stay active during or after work hours.' },
        { term: 'Relaxation Pods', detail: 'Quiet spaces to take a break and recharge.' },
        { term: 'Recreational Areas', detail: 'Informal settings to unwind between work hours.' },
        { term: 'Gaming Zones', detail: 'Spaces for casual recreation and entertainment.' },
        { term: 'Richersip Cafe', detail: 'A welcoming spot for coffee, quick bites and informal conversations.' },
        { term: 'Rooftop Restaurant', detail: 'A dining destination for meals and social gatherings.' },
        { term: 'Informal Meeting Environments', detail: 'Relaxed settings for conversations outside the traditional meeting room.' },
        { term: 'Hospitality Spaces', detail: 'Welcoming environments for hosting guests and visitors.' },
      ],
    },
  ],
}

export const startup = {
  eyebrow: 'RAC Startup Program',
  title: 'RAC Startup Program',
  intro:
    'The RAC Startup Program is presented as a programme within RAC Tower to help founders build, launch, and scale startups. The programme combines infrastructure, capital guidance, mentorship, and execution support.',
  whoItSupports: {
    eyebrow: 'Cohorts',
    title: 'Who the programme supports',
    tiers: [
      {
        badge: 'Early Stage',
        title: 'Aspiring and early-stage founders',
        detail:
          'Founders with a problem statement or market insight who need support with ideation, prototyping, branding, launch, and early traction.',
      },
      {
        badge: 'Validation & Traction',
        title: 'Startups with an MVP or early traction',
        detail:
          'Businesses that have an existing product, early customer feedback, or paying customers and require support with positioning, branding, sales, or operations.',
      },
      {
        badge: 'Scale & Expansion',
        title: 'Scalable digital and product ventures',
        subtitle: 'Categories:',
        categories: [
          'D2C, F&B and FMCG brands.',
          'IoT and hardware innovators.',
          'SaaS and technology-driven products.',
          'Creator-led and digital-first businesses.',
        ],
      },
    ],
  },
  selectionProcess: {
    eyebrow: 'Pathway',
    title: 'Selection process',
    intro: 'A clear four-step route from founder application to programme onboarding.',
    steps: [
      {
        term: 'Application',
        detail: 'Submit an application through the RAC Startup Portal.',
      },
      {
        term: 'Internal screening',
        detail: 'The RAC team reviews and verifies the application.',
      },
      {
        term: 'Online interview',
        detail: 'Assess founder clarity, market understanding, commitment, and feasibility.',
      },
      {
        term: 'Final pitch',
        detail: 'Selected applicants present to RAC management with the required documents.',
      },
    ],
  },
  founderOnboarding: {
    eyebrow: 'Curriculum',
    title: 'Founder onboarding',
    intro: "The programme's stated onboarding areas include:",
    areas: [
      'Startup fundamentals.',
      'Market understanding.',
      'MVP and product-building logic.',
      'Branding and positioning.',
      'Sales and pricing frameworks.',
      'Finance and runway management.',
      'Leadership fundamentals.',
      'Tower systems, SOPs, and reporting structure.',
    ],
  },
  growthManager: {
    eyebrow: 'Execution Partner',
    title: 'Dedicated Growth Manager',
    lead: 'Each startup is paired with a dedicated Growth Manager.',
    subtitle: 'The responsibilities include:',
    responsibilities: [
      'Tracking KPIs and milestones.',
      'Coordinating technology, marketing, sales, finance, and legal teams.',
      'Supporting fundraising and investor conversations.',
      'Conducting regular progress reviews.',
    ],
  },
  growthRoadmap: {
    eyebrow: 'Milestone Path',
    title: 'Growth Roadmap',
    description:
      'A 12-month startup roadmap has been proposed covering burn, breakeven, return, and profit, with an optional extension of up to 18 months for correction or optimisation along with a peer environment of 30 to 50 founders per floor.',
  },
  // Pillars retained for Story.jsx compatibility
  pillars: [
    {
      name: 'Onboarding',
      body:
        "In the first weeks at RAC Tower, every founder goes through a structured onboarding program covering startup fundamentals, market understanding, MVP and product-building logic, branding and positioning, sales and pricing frameworks, and the basics of finance and runway management. Founders are also introduced to leadership fundamentals and to the Tower's systems, SOPs and reporting structure, building the foundation to begin building and scaling with confidence.",
    },
    {
      name: 'Dedicated Growth Manager',
      body:
        "Each startup is paired with a dedicated Growth Manager who acts as the founder's central point of coordination and accountability. The Growth Manager tracks KPIs and milestones, coordinates across tech, marketing, sales, finance and legal teams, supports founders through fundraising and investor conversations, and reviews progress through regular check-ins, so no founder is navigating the process alone.",
    },
    {
      name: 'Growth Roadmap',
      body:
        'Every startup works to a defined 12-month roadmap covering burn, breakeven, return and profit, with an optional extension of up to 18 months where correction or optimisation is needed. Startups also operate within a peer environment of 30 to 50 founders per floor, creating shared learning and exposure to founders at different stages of the same journey.',
    },
  ],
}

export const why = {
  title: 'Why RAC Tower',
  image: '/images/why-floors.jpg',
  alt: 'A working floor inside the tower',
  body:
    "RAC Tower isn't built around a single idea of what a workspace should look like. It's built around what a business actually needs across a working day. Each floor is dedicated to a different function that a growing business relies on, from marketing and technology to leadership, creative production and client engagement, so every department has a space designed specifically for how it works. Alongside this, dedicated recreational floors give teams a genuine space to step away and recharge. Nothing here is decorative. Every floor earns its place by supporting real business activity, from focused execution to genuine recovery.",
}

export const audience = {
  title: "Who It's For",
  intro:
    'Built for teams that need a structured, professional environment to work, host, create and grow.',
  items: [
    {
      term: 'Established businesses and corporate teams.',
      detail: 'Looking for a professional base to operate from.',
    },
    {
      term: 'Leadership and executive teams.',
      detail: 'Looking for space suited to focused, high-level work.',
    },
    {
      term: 'Content creators and creative teams.',
      detail: 'Looking for studios and creative facilities.',
    },
    {
      term: 'Organisations hosting events, workshops or presentations.',
      detail: 'Looking for scale and structure.',
    },
    {
      term: 'Founders and startups.',
      detail:
        'Looking for hands-on, structured support to build and grow, through the RAC Startup Program.',
    },
  ],
}

export const waitlist = {
  headline: 'Be Among the First at RAC Tower',
  body:
    'RAC Tower is opening soon in Calicut. Join the waitlist to get early access and priority updates as workspaces, event spaces and studios open their doors.',
  cta: 'Join the Waitlist',
  interests: ['Workspace', 'Event Space', 'Studio', 'Startup Program'],
  fields: {
    name: 'Name',
    business: 'Business Name',
    email: 'Email',
    phone: 'Phone',
    interest: 'What are you interested in?',
  },
}

export const footer = {
  tagline: 'a project by rac',
  quickLinksLabel: 'Quick Links',
  quickLinks: [
    { label: 'Facilities', href: '#facilities' },
    { label: 'Waitlist', href: '#waitlist' },
  ],
}

/* Navigation labels are section titles taken verbatim from the brief — no
   invented wayfinding words. */
export const nav = [
  { label: 'About', href: '/about', isPage: true },
  { label: 'Floors & Spaces', href: '/floors', isPage: true },
  { label: 'Facilities', href: '/facilities', isPage: true },
  { label: 'Startup Program', href: '/startup', isPage: true },
  { label: 'Gallery', href: '/gallery', isPage: true },
  { label: 'Contact', href: '/contact', isPage: true },
]

export const aboutPage = {
  eyebrow: 'WHAT IS RAC TOWER',
  headline: 'More Than You Might Expect.',
  intro:
    'A 10-floor business destination in Calicut, designed to do more than provide space. It brings together workspaces, creative studios, event spaces, wellness and the support to help businesses grow.',
  whatIsTitle: 'What Is RAC Tower?',
  whatIsBody:
    'RAC Tower is a project of RAC and a premium business destination in Calicut (Kozhikode). Across 45,000+ sq. ft. and ten floors, it brings workspaces, corporate offices, creative studios, innovation labs, event spaces, hospitality and wellness under one address, professionally managed from the ground floor to the rooftop.',
  whatIsSecondary:
    'It is the corporate headquarters of RAC, and it is open to businesses and professionals beyond it.',
  whyCalicut: {
    eyebrow: 'Location Advantage',
    title: 'Why Calicut?',
    subtitle: 'Calicut gives a business reach, talent and room to grow.',
    items: [
      {
        term: 'Well connected.',
        detail: 'Air, rail and road links to Kerala, Bengaluru and the Gulf.',
      },
      {
        term: 'Skilled talent.',
        detail: 'Skilled professionals available to hire locally.',
      },
      {
        term: 'Practical costs.',
        detail: 'Real-estate, operating and hiring costs that suit growing businesses.',
      },
      {
        term: 'Global ties.',
        detail: 'A strong NRI presence and connections across the world.',
      },
      {
        term: 'A growing startup scene.',
        detail: 'A developing startup and technology environment.',
      },
      {
        term: 'A strong academic base.',
        detail: 'Educational institutions in and around the city, including NIT Calicut and IIM Kozhikode.',
      },
    ],
  },
  cta: {
    title: 'Find Your Place at RAC Tower.',
    body: 'Looking for a workspace? Planning a business event? Interested in exploring what RAC Tower has to offer?',
    subBody: "Let's help you find the right space for your needs.",
    primaryCta: 'Enquire Now',
    secondaryCta: 'Book a Visit',
  },
}

export const findUs = {
  eyebrow: 'Find Us',
  title: 'A New Address for Businesses in Calicut.',
  body:
    'Located in Calicut, Kerala, RAC Tower offers a dedicated destination for businesses, professionals and organisations looking for a place to work, meet and connect.',
  secondaryBody:
    "Whether you're visiting for a meeting, exploring workspace options or attending an event, RAC Tower welcomes you.",
  mapLabel: 'Location: MAP',
  directionsCta: 'Get Directions',
  directionsHref: 'https://maps.google.com/?q=Calicut,Kerala',
  visitCta: 'Schedule a Visit',
}

export const startupTeaser = {
  eyebrow: 'RAC Startup Program',
  title: 'Have a Business Idea Worth Building?',
  body:
    'Explore the RAC Startup Program and discover a structured approach to taking your business forward.',
  cta: 'Explore the Program',
}

export const startupPage = {
  eyebrow: 'RAC STARTUP PROGRAM',
  headline: 'Build, launch and scale with structure.',
  intro:
    'A structured program inside RAC Tower for founders who want to build, launch and scale. It brings together infrastructure, capital guidance, mentorship and execution support, with a dedicated Growth Manager beside you.',
  whoCanApply: {
    eyebrow: 'Eligibility',
    title: 'Who Can Apply?',
    items: [
      {
        title: 'Aspiring Founders',
        detail:
          'You have a problem worth solving or a market insight, and need help with ideation, prototyping, branding and launch.',
      },
      {
        title: 'Early-Stage Startups',
        detail:
          'You are building toward your first traction and need structure around product, positioning and execution.',
      },
      {
        title: 'Startups with MVP or Early Traction',
        detail:
          'You have a product, customer feedback or paying customers, and need support with positioning, branding, sales or operations.',
      },
    ],
  },
  support: {
    eyebrow: 'What You Get',
    title: 'Support and Services',
    growthManager: {
      title: 'Dedicated Growth Manager',
      lead: 'Every startup is paired with a Growth Manager who:',
      bullets: [
        'Tracks KPIs and milestones',
        'Coordinates technology, marketing, sales, finance and legal teams',
        'Supports fundraising and investor conversations',
        'Holds regular progress reviews',
      ],
    },
    roadmap: {
      title: '12-Month Growth Roadmap',
      detail:
        'A structured roadmap that plans the path through burn, breakeven, return and profit. An extension of up to 18 months is available for correction or optimisation.',
    },
    onboarding: {
      title: 'Founder Onboarding',
      lead: 'Before the roadmap begins, founders are onboarded on:',
      bullets: [
        'Startup fundamentals and market understanding',
        'MVP and product-building logic',
        'Branding and positioning',
        'Sales and pricing frameworks',
        'Finance and runway management',
        'Leadership fundamentals',
        'Tower systems, SOPs and reporting structure',
      ],
    },
    peerEnvironment: {
      title: 'A Peer Environment',
      detail: 'Work alongside 30 to 50 founders on your floor, all building in the same space.',
    },
  },
  selection: {
    eyebrow: 'How It Works',
    title: 'Selection Process',
    steps: [
      {
        title: 'Application',
        detail: 'Submit your application through the RAC Startup Portal.',
      },
      {
        title: 'Internal Screening',
        detail: 'The RAC team reviews and verifies it.',
      },
      {
        title: 'Online Interview',
        detail: 'We assess founder clarity, market understanding, commitment and feasibility.',
      },
      {
        title: 'Final Pitch',
        detail: 'Selected applicants present to RAC management with the required documents.',
      },
    ],
  },
  cta: {
    prompt: 'The first step is an application.',
    button: 'Start Your Application',
  },
}

export const facilitiesPage = {
  eyebrow: 'Amenities & Facilities',
  headline: 'All day, all here.',
  intro: "First meeting to final break, it's all here.",
  groups: [
    {
      id: 'work',
      number: '01',
      name: 'Work Space',
      intro: 'Settings for individuals, growing teams and established businesses.',
      image: '/images/work-open-plan.jpg',
      alt: 'Open-plan floor of workstations under linear lighting',
      items: [
        { term: '300+ Workstations', detail: 'Desks for individuals and teams.' },
        { term: 'Private Offices', detail: 'Enclosed offices for businesses that need their own space.' },
        { term: 'Executive Workspaces', detail: 'Offices for leadership and senior teams.' },
        { term: 'Meeting Rooms', detail: 'Rooms for team meetings and client conversations.' },
        { term: 'Conference Rooms', detail: 'Space for formal meetings and presentations.' },
        { term: 'Discussion Areas', detail: 'Open spots for quick, collaborative conversations.' },
      ],
    },
    {
      id: 'create',
      number: '02',
      name: 'Create',
      intro: 'Space to produce, design and build.',
      image: '/images/create-video.jpg',
      alt: 'A cinema camera on a lit video-production set',
      items: [
        { term: 'Podcast Studios', detail: 'Rooms for recording audio and podcasts.' },
        { term: 'Video Production Facilities', detail: 'Space to shoot and produce video.' },
        { term: 'Interview Spaces', detail: 'Settings for recorded conversations and interviews.' },
        { term: 'Branding & Creative Facilities', detail: 'Workspaces for design and brand building.' },
        { term: 'Technology-Focused Workspaces', detail: 'Environments for technology and innovation projects.' },
      ],
    },
    {
      id: 'host',
      number: '03',
      name: 'Meet & Host',
      intro: 'From focused boardroom discussions to larger professional gatherings.',
      image: '/images/host-convention.jpg',
      alt: 'A full convention hall facing a presentation screen',
      items: [
        { term: '100-Seater Convention Hall', detail: 'For conventions, presentations and large events.' },
        { term: '40-Seater Round-Table Hall', detail: 'For discussions and group sessions.' },
        { term: 'Corporate Event Spaces', detail: 'For launches, business events and professional occasions.' },
        { term: 'Workshop Facilities', detail: 'For training and knowledge sharing.' },
        { term: 'Presentation Facilities', detail: 'For demonstrations and presentations.' },
        { term: 'Leadership Discussion Spaces', detail: 'For strategic and executive meetings.' },
        { term: 'Professional Gathering Areas', detail: 'For networking between professionals.' },
      ],
    },
    {
      id: 'recharge',
      number: '04',
      name: 'Recharge & Connect',
      intro: 'Wellness, recreation and hospitality for the time around the work.',
      image: '/images/recharge-restaurant.jpg',
      alt: 'A warmly lit rooftop restaurant interior',
      items: [
        { term: 'Gym', detail: 'Training before, during or after work.' },
        { term: 'Relaxation Pods', detail: 'Quiet corners for a short break.' },
        { term: 'Recreational Areas', detail: 'Informal spaces to unwind.' },
        { term: 'Gaming Zones', detail: 'Casual recreation and entertainment.' },
        { term: 'Richersip Cafe', detail: 'Coffee, quick bites and informal conversations.' },
        { term: 'Rooftop Restaurant', detail: 'Meals and social gatherings.' },
        { term: 'Informal Meeting Environments', detail: 'Relaxed spaces for conversations outside the meeting room.' },
        { term: 'Hospitality Spaces', detail: 'Space to host guests and visitors.' },
      ],
    },
  ],
  cta: {
    prompt: 'Looking for something specific?',
    button: 'Contact Us',
  },
}

export const floorsPage = {
  eyebrow: 'FLOORS & SPACES',
  headline: 'Each Floor, a Different Role.',
  intro:
    'Walk through RAC Tower one floor at a time, from the first greeting at reception to the rooftop.',
  floors: [
    {
      level: 'Ground Floor',
      tag: 'Floor 00',
      title: 'Reception, Help Desk and Richersip Cafe',
      description:
        'The first stop for every visitor. Reception and the help desk handle arrivals and enquiries, while the cafe and waiting lounge give guests and teams a place to settle in and talk.',
      image: '/images/recharge-cafe.jpg',
      alt: 'Richersip Cafe and ground floor reception lounge',
      facilities: [
        'Help desk and visitor support',
        'Richersip Cafe',
        'Waiting lounge',
        'Space for informal discussions and networking',
      ],
    },
    {
      level: 'Floors 01 and 02',
      tag: 'Floors 01 & 02',
      title: 'Co-working and Collaboration',
      description:
        'Flexible workspace for startups, freelancers and business teams, with room for both focused work and working together. Across the two floors: 160+ flexible workstations and capacity for 320+ seats.',
      image: '/images/work-coworking.webp',
      alt: 'Co-working and collaboration workstations across Floors 01 and 02',
      facilities: [
        'Flexible workstations',
        'Meeting pods',
        'Mini conference hall',
        'Lounge area',
        'Informal discussion and collaboration spaces',
      ],
    },
    {
      level: 'Floor 03',
      tag: 'Floor 03',
      title: 'Co-working and Growth Services',
      description:
        'Everyday workspace with growth support close at hand. Growth Manager and Floor Manager cabins are on the floor, near the teams they work with.',
      image: '/images/work-open-plan.jpg',
      alt: 'Floor 03 co-working and growth services workspace',
      facilities: [
        'Growth and Floor Manager cabins',
        'Main workstations',
        'Meeting pods',
        'Conference room',
        'Workstation lounge',
      ],
    },
    {
      level: 'Floor 04',
      tag: 'Floor 04',
      title: 'Convention and Networking Hall',
      description:
        'The floor for bigger gatherings: startup pitches, investor meetings and professional events, with a VIP lounge and guest rooms for hosting.',
      image: '/images/host-convention.jpg',
      alt: 'Convention and networking hall on Floor 04',
      facilities: ['Convention halls', 'VIP lounge', 'Guest rooms'],
    },
    {
      level: 'Floor 05',
      tag: 'Floor 05',
      title: 'Marketing and Brand Innovation Hub',
      description:
        'A creative floor for building brands and producing content, with studios for podcasts, production and design.',
      image: '/images/create-branding-studio.webp',
      alt: 'Marketing and brand innovation studio on Floor 05',
      facilities: [
        'Open studio',
        'Marketing desk',
        'Podcast studio',
        'Production suite',
        'Creative studios',
        'Seating area',
        'Open-air space',
      ],
    },
    {
      level: 'Floor 06',
      tag: 'Floor 06',
      title: 'Software and Hardware Innovation Labs',
      description:
        'Technical workspace for software, engineering and technology projects, including a high-spec lab for AI development and an innovation lab for testing new ideas.',
      image: '/images/create-tech-lab.webp',
      alt: 'Software and hardware innovation labs on Floor 06',
      facilities: [
        'IT workspace',
        'Conference room',
        'Waiting area',
        'AI & high-spec lab',
        'Lounge area',
        'Innovation lab',
      ],
    },
    {
      level: 'Floor 07',
      tag: 'Floor 07',
      title: 'Wellness and Creativity Zone',
      description:
        'A floor for the part of the day beyond the desk: training, stillness and play, all inside the same building.',
      image: '/images/recharge-gym.jpg',
      alt: 'Wellness, fitness and recreation zone on Floor 07',
      facilities: [
        'Fitness area',
        'Yoga/Meditation hall',
        'VR and gaming zone',
        'Library',
        'Mind Peace Center',
      ],
    },
    {
      level: 'Floor 08',
      tag: 'Floor 08',
      title: 'Corporate and Investor Offices',
      description:
        "RAC's corporate hub, set up for leadership, corporate operations and investor conversations.",
      image: '/images/work-boardroom.jpg',
      alt: 'Executive conference room and corporate offices on Floor 08',
      facilities: [
        'Large conference room',
        'Office cabins',
        'Waiting areas',
        'Executive lounge',
        "RAC Chairman's Cabin",
      ],
    },
    {
      level: 'Floor 09',
      tag: 'Rooftop — Floor 09',
      title: 'Food Court and F&B Innovation Zone',
      description:
        'The top of the tower is for food, hospitality and meeting people, from casual meals to food and beverage research.',
      image: '/images/recharge-restaurant.jpg',
      alt: 'Rooftop food court and F&B innovation zone on Floor 09',
      facilities: [
        'Food court with multiple outlets',
        'Food and beverage research centre',
        'Social and networking space',
      ],
    },
  ],
  cta: {
    prompt: 'See it in person.',
    button: 'Book a Visit',
  },
}

export const floorConcept = {
  eyebrow: 'A Closer Look',
  title: 'Discover What Lies Within.',
  intro:
    'From the welcoming reception on the ground floor to the rooftop experience, each level of RAC Tower has been designed with a distinct purpose. Take a closer look at the spaces, facilities and experiences that make up this ten-floor destination.',
  floors: [
    {
      level: 'Ground Floor',
      tag: 'Floor 00',
      title: 'Reception, Help Desk and Richersip Cafe',
      description:
        'The first point of contact, bringing together reception, visitor support and cafe spaces.',
      facilities: [
        'Help desk and visitor support.',
        'Richersip Cafe.',
        'Waiting lounge.',
        'Space for informal discussions and networking.',
      ],
    },
    {
      level: 'Floors 01 and 02',
      tag: 'Floors 01 & 02',
      title: 'Co-working and Collaboration',
      description:
        'Flexible workspaces designed for startups, freelancers and business teams to work and collaborate.',
      capacity: '160+ flexible workstations · 320+ seats capacity',
      facilities: [
        'Flexible workstations.',
        'Meeting pods.',
        'Mini conference hall.',
        'Lounge area.',
        'Informal discussion and collaboration spaces.',
      ],
    },
    {
      level: 'Floor 03',
      tag: 'Floor 03',
      title: 'Co-working and Growth Services',
      description:
        'A workspace that combines everyday business operations with dedicated growth support.',
      facilities: [
        'Growth And Floor Manager Cabins.',
        'Main Workstations.',
        'Meeting Pods.',
        'Conference Room.',
        'Workstation Lounge.',
      ],
    },
    {
      level: 'Floor 04',
      tag: 'Floor 04',
      title: 'Convention and Networking Hall',
      description:
        'A professional setting for business events, startup pitches, investor meetings and networking.',
      facilities: [
        'Convention Halls.',
        'VIP Lounge.',
        'Guest Rooms.',
      ],
    },
    {
      level: 'Floor 05',
      tag: 'Floor 05',
      title: 'Marketing and Brand Innovation Hub',
      description:
        'A creative space for brand development, content production and marketing activities.',
      facilities: [
        'Open Studio.',
        'Marketing Desk.',
        'Podcast Studio.',
        'Production Suite.',
        'Creative Studios.',
        'Seating Area.',
        'Open-Air Space.',
      ],
    },
    {
      level: 'Floor 06',
      tag: 'Floor 06',
      title: 'Software and Hardware Innovation Labs',
      description:
        'Dedicated technical environments for software development, engineering and technology innovation.',
      facilities: [
        'IT Workspace.',
        'Conference Room.',
        'Waiting Area.',
        'AI & High-Spec Lab.',
        'Lounge Area.',
        'Innovation Lab.',
      ],
    },
    {
      level: 'Floor 07',
      tag: 'Floor 07',
      title: 'Wellness and Creativity Zone',
      description:
        'A space for fitness, relaxation, recreation and activities beyond the workday.',
      facilities: [
        'Fitness Area.',
        'Yoga/Meditation Hall.',
        'VR and Gaming Zone.',
        'Library.',
        'Mind Peace Center.',
      ],
    },
    {
      level: 'Floor 08',
      tag: 'Floor 08',
      title: 'Corporate and Investor Offices',
      description:
        'An executive environment for corporate operations, leadership and investor interactions.',
      facilities: [
        'Large conference room.',
        'Office cabins.',
        'Waiting areas.',
        'Executive lounge.',
        'RAC Chairman’s Cabin.',
      ],
    },
    {
      level: 'Rooftop — Floor 09',
      tag: 'Floor 09',
      title: 'Food Court and F&B Innovation Zone',
      description:
        'A rooftop destination for dining, and social gatherings.',
      facilities: [
        'Food court with multiple outlets.',
        'Food and beverage research centre.',
        'Social and networking space.',
      ],
    },
  ],
}

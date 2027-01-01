/**
 * The single source of truth for every project on this site.
 *
 * - `liveUrl` is only set when the deployment is public and known to work.
 * - `githubUrl` is only set when the repository is public. Without it the page
 *   says the source is private instead of linking to a 404.
 * - Screens are real captures. `caption` says so when the data in them is made up.
 *
 * To add a project: put its images in public/projects, add an entry here, and
 * the home page, its own page and the sitemap all pick it up.
 */

export type Screen = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** The picture on the ring, and the part of it to keep when it is cropped. */
export type Cover = { screen: Screen; focus: string };

export type Project = {
  slug: string;
  title: string;
  /** one short line, used on the home page and under the title */
  line: string;
  /** the few technologies worth naming in a list row */
  stack: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  /** the real path through the system, in order */
  steps: { label: string; detail: string }[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  note?: string;
  /** the first one or two screens open the project page */
  screens: Screen[];
  caption?: string;
  /** without one the ring shows the name instead */
  cover?: Cover;
};

const web = (name: string, alt: string): Screen => ({
  src: `/projects/${name}.webp`,
  alt,
  width: 2560,
  height: 1600,
});
const helpdesk = (name: string, alt: string): Screen => ({
  src: `/projects/helpdesk-${name}.webp`,
  alt,
  width: 2880,
  height: 1900,
});
const phone = (name: string, alt: string): Screen => ({
  src: `/projects/${name}.webp`,
  alt,
  width: 780,
  height: 1688,
});
const phoneHd = (name: string, alt: string): Screen => ({ ...phone(name, alt), width: 1170, height: 2532 });
const wardrobe = (name: string, alt: string): Screen => ({
  src: `/projects/wardrobe-${name}.webp`,
  alt,
  width: 822,
  height: 1782,
});
const poster = (name: string, alt: string): Screen => ({
  src: `/projects/movie-${name}.webp`,
  alt,
  width: 1080,
  height: 1350,
});

export const projects: Project[] = [
  {
    slug: 'eventradar-india',
    cover: {
      screen: phoneHd('eventradar-phone-discover', 'EventRadar discover screen on a phone'),
      focus: 'top',
    },
    title: 'EventRadar India',
    line: 'Tech events and hackathons across India, collected every two hours',
    stack: 'React, TypeScript, Python',
    overview:
      'Pick a day, a city and a kind of event, and EventRadar shows what is on. Register always opens the event’s own page.',
    problem:
      'Tech events in India are spread over many sites, and the same event often appears on several of them with different details.',
    solution:
      'A scheduled job collects public sources, cleans them and merges duplicates into one list. When a source does not state a price, a time or a venue, the page says so instead of guessing.',
    features: [
      'Search written as a sentence you can change: “I’m free on Saturday in all of India, show me anything”',
      'A map of cities and venues drawn from the project’s own files, with no map service',
      'A day planner that warns when two events overlap',
      'Saved events stay on your own device, with no account, and the app opens without a connection',
    ],
    steps: [
      { label: 'Public sources', detail: 'Open feeds and public event calendars' },
      { label: 'GitHub Actions', detail: 'Collects, cleans and merges duplicates every two hours' },
      { label: 'Catalogue', detail: 'If a collection fails, the last good list stays online' },
      { label: 'Cloudflare Pages', detail: 'Serves plain files, so there is no server to wake up' },
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Python', 'FastAPI', 'PostgreSQL', 'Playwright', 'GitHub Actions'],
    liveUrl: 'https://eventradar-india.pages.dev',
    screens: [
      web('eventradar-map', 'EventRadar map of India with the number of events in each city'),
      phoneHd('eventradar-phone-plan', 'EventRadar on a phone, showing a day plan with three events'),
      web('eventradar-home', 'EventRadar home page with a sentence to choose a day, a city and a kind of event'),
      web('eventradar-event', 'A single event page in EventRadar'),
      phoneHd('eventradar-phone-discover', 'EventRadar discover screen on a phone'),
      phoneHd('eventradar-phone-explore', 'EventRadar event list on a phone'),
      phoneHd('eventradar-phone-map', 'EventRadar map on a phone'),
    ],
  },
  {
    slug: 'ai-helpdesk',
    cover: {
      screen: helpdesk('chat', 'An AI Helpdesk answer with its sources'),
      focus: '67% 0',
    },
    title: 'AI Helpdesk',
    line: 'A support assistant that checks each answer against its sources before you see it',
    stack: 'LangGraph, FastAPI, PostgreSQL',
    overview:
      'Most AI chatbot demos are one model call in a text box. This one is built around what makes an answer trustworthy: grounded retrieval, a separate check, and a gate that decides between answering, searching wider and handing off to a person.',
    problem:
      'The dangerous failure for a support bot is not a wrong answer. It is a confident wrong answer, with no way to check it.',
    solution:
      'Answers are assembled from retrieved passages, then checked against those same passages before anyone sees them. Low confidence moves the question up through three support levels instead of guessing.',
    features: [
      'A 14-node LangGraph state machine runs every chat turn',
      'Full-text and vector search, combined with Reciprocal Rank Fusion',
      'A verifier checks each answer against its sources before delivery',
      'Every human resolution becomes a new knowledge article',
    ],
    steps: [
      { label: 'React client', detail: 'A question in plain English' },
      { label: 'FastAPI', detail: 'Signed-in endpoint, limited by role' },
      { label: 'LangGraph', detail: 'A graph of 14 agent steps' },
      { label: 'Retrieval', detail: 'Full-text and vector search together' },
      { label: 'Grounding check', detail: 'Answer, search wider or escalate' },
    ],
    technologies: ['Python', 'FastAPI', 'LangGraph', 'React', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/PrabhasMaringanti-20/multi-agent-ai-helpdesk',
    liveUrl: 'https://multi-agent-helpdesk.vercel.app',
    note: 'The API sleeps on a free tier, so the first request can take up to a minute.',
    screens: [
      helpdesk('chat', 'The AI chat answering a VPN question with cited sources'),
      helpdesk('admin', 'Admin dashboard showing ticket volume and knowledge base health'),
      helpdesk('knowledge', 'Knowledge base listing articles made from resolved tickets'),
      helpdesk('tickets', 'Ticket queue with support levels and assignment'),
    ],
  },
  {
    slug: 'wardrobe-mirror',
    cover: {
      screen: wardrobe('mirror', 'Wardrobe Mirror dressing a body outline'),
      focus: 'top',
    },
    title: 'Wardrobe Mirror',
    line: 'Mix your own clothes on a body outline before you dress. Works fully offline',
    stack: 'Kotlin, Jetpack Compose, Room',
    overview:
      'Photograph your clothes, swipe through combinations on an outline and save the outfits you like. Everything stays on the phone.',
    problem:
      'Wardrobe apps usually want an account and an upload of your photos just to suggest what to wear.',
    solution:
      'An Android app with no internet permission at all. Combinations, colour matching and ranking all run on the phone, and a backup is one ZIP file that you keep.',
    features: [
      'Swipe to change a piece, and lock one to keep it while the rest change',
      'Clothes in the laundry are left out until you turn them back on',
      'Ideas ranked by colour, contrast, occasion and how recently you wore a piece',
      'A restore shows a preview first and never deletes items',
    ],
    steps: [
      { label: 'Camera or photo picker', detail: 'Mark several items in one photo' },
      { label: 'Room database', detail: 'Items, outfits and plans in private storage' },
      { label: 'Core module', detail: 'Plain Kotlin for combinations, ranking and undo' },
      { label: 'Compose screens', detail: 'Mirror, closet, outfits and a five-day plan' },
    ],
    technologies: ['Kotlin', 'Jetpack Compose', 'CameraX', 'Room'],
    githubUrl: 'https://github.com/PrabhasMaringanti-20/wardrobe-and-digital-mirror',
    note: 'Tested on an Android emulator so far, not yet on a physical phone.',
    screens: [
      wardrobe('mirror', 'Wardrobe Mirror showing a white shirt and navy trousers on a body outline'),
      wardrobe('layers', 'The mirror in dark mode with a blazer over a locked blue shirt'),
      wardrobe('closet', 'The closet with shirts, search and laundry status'),
      wardrobe('ethnic', 'The mirror showing a teal kurta set'),
      wardrobe('outfits', 'Three saved outfits with names and favourites'),
      wardrobe('planner', 'A plan of outfits for the next five days'),
    ],
    caption: 'The clothes in these screens are drawn by code as demo data.',
  },
  {
    slug: 'namaste',
    cover: {
      screen: phone('namaste-chat', 'A chat in Namaste'),
      focus: 'top',
    },
    title: 'Namaste',
    line: 'A private chat app that installs from the browser',
    stack: 'React, Socket.io, SQLite',
    overview:
      'A chat app for a small circle of people, in English and Telugu. It opens from the home screen like any other app, with no app store in between.',
    problem:
      'A web chat feels second-rate if messages arrive late, or stop arriving when the tab is closed.',
    solution:
      'Messages travel over a live socket connection while the app is open, and the server switches to push notifications when the other person is away.',
    features: [
      'Sent, delivered and read ticks, typing and who is online',
      'Push notifications on Android and iPhone when the app is closed',
      'Installs to the home screen and opens full screen',
      'A test script signs in two accounts and checks delivery, receipts and presence',
    ],
    steps: [
      { label: 'React app', detail: 'Installable, with a service worker' },
      { label: 'Express and Socket.io', detail: 'One server for the API, sockets and files' },
      { label: 'SQLite', detail: 'Messages and accounts' },
      { label: 'Web Push', detail: 'Used when the recipient is not connected' },
    ],
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'Socket.io', 'SQLite', 'Web Push'],
    screens: [
      phone('namaste-chat', 'A chat between two demo accounts planning a Saturday trip'),
      phone('namaste-welcome', 'The Namaste welcome screen with its bronze logo'),
    ],
    caption: 'The conversation is between two demo accounts.',
  },
  {
    slug: 'vet-ai',
    cover: {
      screen: { src: '/projects/vet-ai-idea.webp', alt: 'The VET-AI idea form', width: 2394, height: 1758 },
      focus: '0 0',
    },
    title: 'VET-AI',
    line: 'Tests a business idea against live web results',
    stack: 'FastAPI, Gemini, React',
    overview:
      'VET-AI finds evidence before it gives an opinion. It searches the web for real competitors, then grades the idea in one of three tones, from supportive to skeptical.',
    problem:
      'Asking a language model to judge a business idea with no evidence produces confident, agreeable fiction.',
    solution:
      'The judgement is grounded in live search results, forced into a strict format and checked against the evidence before it is shown.',
    features: [
      'Finds live competitors through Tavily, falling back to DuckDuckGo',
      'Three reviewer tones that change the verdict',
      'Structured output from Gemini, validated before it is shown',
    ],
    steps: [
      { label: 'React client', detail: 'The idea, plus budget and timeline' },
      { label: 'FastAPI', detail: 'Validates the request and plans the analysis' },
      { label: 'Live web search', detail: 'Tavily, falling back to DuckDuckGo' },
      { label: 'Gemini', detail: 'Reviews the idea in the chosen tone' },
      { label: 'Validation', detail: 'Checked against the evidence, then stored' },
    ],
    technologies: ['Python', 'FastAPI', 'Gemini', 'React', 'Tavily'],
    githubUrl: 'https://github.com/PrabhasMaringanti-20/ai-idea-validator',
    liveUrl: 'https://vet-ai-frontend-two.vercel.app',
    screens: [
      {
        src: '/projects/vet-ai-idea.webp',
        alt: 'The VET-AI form with a business idea and a slider for how strict the review should be',
        width: 2394,
        height: 1758,
      },
    ],
  },
  {
    slug: 'royalbank',
    title: 'RoyalBank',
    line: 'Bank onboarding with separate KYC and compliance roles',
    stack: 'ASP.NET Core, SQL Server',
    overview:
      'RoyalBank models customer onboarding the way a bank structures it: separate KYC, compliance and admin roles, tracked documents, risk profiles that decide routing, and an audit log behind it all.',
    problem:
      'Onboarding a bank customer is not a form submission. It is an approval workflow with several parties, separation of duties and an audit trail.',
    solution:
      'Each officer role has its own controller and service, storage sits behind repository interfaces, and approvals follow explicit risk scoring.',
    features: [
      'Separate controllers and services for each officer role',
      'Risk profiles that classify applications and route them',
      'Repository interfaces over every data path',
      'Entity Framework Core code-first migrations on SQL Server',
    ],
    steps: [
      { label: 'Razor views', detail: 'A dashboard for each role' },
      { label: 'Controllers', detail: 'One per officer role' },
      { label: 'Services', detail: 'Onboarding, KYC, risk and compliance' },
      { label: 'Repositories', detail: 'Every data path behind an interface' },
      { label: 'SQL Server', detail: 'Code-first migrations' },
    ],
    technologies: ['C#', 'ASP.NET Core MVC', 'Entity Framework Core', 'SQL Server'],
    githubUrl: 'https://github.com/PrabhasMaringanti-20/Mvc_Project',
    note: 'There is no public demo, because .NET with SQL Server does not fit free hosting. The source is open.',
    screens: [],
  },
  {
    slug: 'movie-post-studio',
    cover: {
      screen: poster('duotone', 'A film review poster'),
      focus: 'top',
    },
    title: 'Movie Post Studio',
    line: 'Turns a film review into a ready-to-post image',
    stack: 'Next.js, SQLite, Ollama',
    overview:
      'Type or speak a review and get a finished poster and caption for an Instagram movie account. Nothing is published for you: you approve it, then post it yourself.',
    problem:
      'Making a consistent post for every film takes longer than writing the review, and AI writers tend to invent names and facts.',
    solution:
      'Film facts come from TMDB and the words come from your own review. A check flags any name in the copy that you did not supply.',
    features: [
      'Spoken reviews are transcribed and filed into the form, and the recording is never stored',
      'The background colour is taken from the film’s own artwork',
      'The writing model can run on your own computer',
      'Changing a rating redraws the image without rewriting the caption',
    ],
    steps: [
      { label: 'Your review', detail: 'Typed, or spoken and transcribed' },
      { label: 'TMDB', detail: 'You confirm the film, it supplies facts and artwork' },
      { label: 'Language model', detail: 'Writes the headline and caption from your words' },
      { label: 'Renderer', detail: 'A 1080 by 1350 image from a fixed template' },
      { label: 'Approval', detail: 'You check it and post it' },
    ],
    technologies: ['Next.js', 'TypeScript', 'SQLite', 'TMDB', 'Ollama', 'Groq'],
    screens: [
      poster('duotone', 'Orange review template with a rating and a short review'),
      poster('carousel', 'Purple review template with the film title on a white card'),
      poster('upcoming', 'Red and white template for upcoming films'),
      poster('calendar', 'Blue template listing release dates'),
    ],
    caption: 'These are sample templates with placeholder artwork and text.',
  },
  {
    slug: 'frame-os',
    cover: {
      screen: { src: '/projects/frame-growth.webp', alt: 'A frame from a FRAME OS video', width: 1080, height: 1920 },
      focus: '50% 62%',
    },
    title: 'FRAME OS',
    line: 'Makes short explainer videos from sourced figures',
    stack: 'Python, FFmpeg',
    overview:
      'A private studio that runs on your own computer and builds a 60-second vertical explainer where every figure traces back to a source.',
    problem:
      'When one number in a finished video turns out to be wrong, fixing it usually means rendering everything again.',
    solution:
      'Each scene knows which facts it uses. Correct one fact and only those scenes are rebuilt.',
    features: [
      'In the example video, a correction renders in 42 seconds instead of 93',
      'Music gets quieter while the voice speaks, and needs its rights approved before export',
      'Runs with no outside calls and no paid services',
      'Source material is never overwritten',
    ],
    steps: [
      { label: 'Facts', detail: 'Each figure is stored with its source' },
      { label: 'Storyboard', detail: 'Scenes refer to facts, not typed numbers' },
      { label: 'Renderer', detail: 'Rebuilds only the scenes that changed' },
      { label: 'FFmpeg', detail: 'Joins video, voice, music and captions' },
    ],
    technologies: ['Python', 'FastAPI', 'FFmpeg', 'SQLite'],
    githubUrl: 'https://github.com/PrabhasMaringanti-20/orchestration_sys-os-',
    screens: [
      {
        src: '/projects/frame-growth.webp',
        alt: 'Video frame showing 25 percent revenue growth for a fictional spice company',
        width: 1080,
        height: 1920,
      },
      {
        src: '/projects/frame-bars.webp',
        alt: 'Video frame with two bars, 80 crore and 100 crore rupees',
        width: 1080,
        height: 1920,
      },
    ],
    caption: 'The company and its figures are fictional.',
  },
  {
    slug: 'ai-mentor-hub',
    title: 'AI Mentor Hub',
    line: 'Tutoring and quizzes made from course material',
    stack: 'Node.js, Gemini, Firebase',
    overview:
      'A learning platform where students ask questions in the context of their course and get quizzes generated from the same material. The first release was validated by student users at NIT Warangal.',
    problem:
      'Static course content cannot tell whether a learner has understood something, or adapt when they have not.',
    solution:
      'Quizzes come from the material itself and questions are answered in context, so the platform responds to the individual learner.',
    features: [
      'Gemini tutoring, answered in the context of the course',
      'Quizzes generated from lesson content',
      'Firebase sign-in with role-based access',
    ],
    steps: [
      { label: 'Browser client', detail: 'Course, chat and quiz views' },
      { label: 'Express server', detail: 'Session and content routes' },
      { label: 'Gemini', detail: 'Tutoring answers and quiz generation' },
      { label: 'Firebase', detail: 'Sign-in, roles and progress' },
    ],
    technologies: ['Node.js', 'Express', 'Gemini', 'JavaScript', 'Firebase'],
    githubUrl: 'https://github.com/PrabhasMaringanti-20/ai-mentor-hub',
    liveUrl: 'https://ai-mentor-hub.onrender.com',
    screens: [],
  },
];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

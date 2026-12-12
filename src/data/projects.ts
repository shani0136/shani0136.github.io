export interface DeepDiveTechRole {
  name: string
  role: string
}

export interface ProjectDeepDive {
  overview: string
  architecture: string
  implementations: {
    title: string
    detail: string
  }[]
  techRoles: DeepDiveTechRole[]
}

export interface Project {
  id: string
  number: string
  category?: string
  title: string
  subtitle: string
  domainLabel: string
  description: string
  highlights: string[]
  technologies: string[]
  githubUrl: string
  liveUrl: string
  screenshotUrl?: string
  deepDive: ProjectDeepDive
}

export const projects: Project[] = [
  {
    id: 'servicefinder',
    number: '01',
    category: 'Local Service Discovery',
    title: 'ServiceFinder',
    subtitle: 'Local Service Provider Discovery Platform',
    domainLabel: 'servicefinder.service-finder.workers.dev',
    description:
      'A web-based platform that helps users discover and connect with nearby service providers through organized service categories and dedicated provider profiles.',
    highlights: [
      'Organized service categories for discovering local professionals.',
      'Dedicated provider profiles with service details and communication options.',
      'Firebase integration for application data management.',
      'Deployed using Cloudflare Workers.',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Firebase', 'Cloudflare Workers'],
    githubUrl: 'https://github.com/shani0136/ServiceFinder',
    liveUrl: 'https://servicefinder.service-finder.workers.dev/',
    screenshotUrl: '/projects/servicefinder.jpg',
    deepDive: {
      overview:
        'Developed as an independent web application to simplify discovering and connecting with local service professionals. The platform organizes providers by service category so users can browse relevant offerings and reach out directly through dedicated provider profiles.',
      architecture:
        'Built as a client-side single-page application using React, TypeScript, and Vite, paired with Firebase for application data management and deployed to the edge using Cloudflare Workers.',
      implementations: [
        {
          title: 'Categorized Service Discovery',
          detail:
            'Structures local professionals into organized service categories so users can narrow down relevant providers quickly without sifting through unstructured listings.',
        },
        {
          title: 'Dedicated Provider Profiles',
          detail:
            'Presents individual provider pages containing service details and direct communication options backed by Firebase data records.',
        },
        {
          title: 'Edge Deployment Pipeline',
          detail:
            'Bundles the Vite-compiled React application with TypeScript type safety and serves it through Cloudflare Workers for fast global delivery.',
        },
      ],
      techRoles: [
        { name: 'React', role: 'Component-based UI for category browsing and provider profile views.' },
        { name: 'TypeScript', role: 'Static typing across application state and provider data structures.' },
        { name: 'Vite', role: 'Fast local development server and optimized production asset bundling.' },
        { name: 'Firebase', role: 'Managed cloud data storage for service categories and provider records.' },
        { name: 'Cloudflare Workers', role: 'Edge hosting and deployment runtime for the web application.' },
      ],
    },
  },
  {
    id: 'smart-complaint-box',
    number: '02',
    category: 'Full-Stack System',
    title: 'Smart Complaint Box',
    subtitle: 'AI-Powered Student Grievance Management System',
    domainLabel: 'smart-complaint-box-2025.web.app',
    description:
      'An intelligent student grievance management platform that streamlines complaint handling through AI-powered classification, severity-based prioritization, group petitions, and real-time complaint tracking. It also provides administrators with an analytics dashboard for efficient grievance management.',
    highlights: [
      'AI-powered complaint classification and severity-based priority routing using Google Gemini API.',
      'Group petitions allowing multiple students to support a shared complaint.',
      'Automated gibberish filtering and real-time complaint updates.',
      'Administrative analytics dashboard with Firebase Firestore integration.',
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'Firebase Firestore',
      'Google Gemini API',
      'Tailwind CSS',
      'Recharts',
    ],
    githubUrl: 'https://github.com/Naseem2917/Smart-Complaint-Box',
    liveUrl: 'https://smart-complaint-box-2025.web.app/',
    screenshotUrl: '/projects/smart-complaint-box.png',
    deepDive: {
      overview:
        'Built to modernize student grievance handling by replacing manual complaint sorting with an AI-assisted workflow. Students can submit individual or group-backed grievances while administrators monitor severity, status, and trends from a central dashboard.',
      architecture:
        'Structured grievance workflow utilizing Cloud Firestore snapshot listeners for live ticket updates. Gemini API performs natural language semantic categorization, priority classification, and automated gibberish filtering before tickets enter administrative review queues.',
      implementations: [
        {
          title: 'AI Triage & Gibberish Filtering',
          detail:
            'Incoming submissions are analyzed via the Google Gemini API to assign semantic categories, evaluate severity priority, and filter out invalid or gibberish entries before queuing.',
        },
        {
          title: 'Petition-Style Group Complaints',
          detail:
            'Supports shared grievance records in Firestore where multiple students can add signatures to elevate recurring campus issues.',
        },
        {
          title: 'Real-Time Administrative Analytics',
          detail:
            'Subscribes to Cloud Firestore snapshot listeners and renders live complaint metrics and category breakdowns using Recharts.',
        },
      ],
      techRoles: [
        { name: 'React 19', role: 'Interactive student submission flows and administrative dashboard views.' },
        { name: 'TypeScript', role: 'Type-safe ticket models, priority enums, and API response handling.' },
        { name: 'Firebase Firestore', role: 'Real-time NoSQL storage with snapshot listeners for live ticket and petition updates.' },
        { name: 'Google Gemini API', role: 'Natural language semantic categorization, severity classification, and gibberish filtering.' },
        { name: 'Tailwind CSS', role: 'Responsive utility-first styling across student and admin interfaces.' },
        { name: 'Recharts', role: 'Interactive data visualizations for grievance volume and category analytics.' },
      ],
    },
  },
  {
    id: 'vibehack-chat',
    number: '03',
    category: 'Messaging Platform',
    title: 'VibeHack Chat (WhatsApp Clone)',
    subtitle: 'AI-Powered Real-Time Messaging Platform',
    domainLabel: 'vibehack-chat.pages.dev',
    description:
      'A feature-rich real-time messaging application supporting one-to-one and group conversations, file sharing, message reactions, and scheduled messaging. It also integrates AI-powered tools for multi-tone message rewriting, conversation summaries, smart replies, and group trip planning.',
    highlights: [
      'Real-time one-to-one and group messaging with reactions, file sharing, and scheduled messages.',
      'AI-powered message rewriting with multiple tones, conversation summaries, and smart replies.',
      'Integrated AI group trip planner for collaborative planning.',
      'Firebase-powered application services with deployment on Cloudflare Pages and Workers.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Firebase (Auth, Firestore, Storage)',
      'Google Gemini AI',
      'Cloudflare Pages',
      'Cloudflare Workers',
    ],
    githubUrl: 'https://github.com/Naseem2917/WhatsApp',
    liveUrl: 'https://vibehack-chat.pages.dev/',
    screenshotUrl: '/projects/vibehack-chat.jpg',
    deepDive: {
      overview:
        'Built during a competitive 48-hour collegiate hackathon. Features individual and group message threads, real-time typing indicators via Firestore document listeners, Google OAuth authentication, and AI-assisted message generation.',
      architecture:
        'Uses Firebase Authentication for Google OAuth sign-in, Cloud Firestore document listeners for low-latency message threads and typing state synchronization, Firebase Storage for media and file attachments, Google Gemini AI for conversational assistance, and Cloudflare Pages & Workers for deployment.',
      implementations: [
        {
          title: 'Real-Time Messaging & Presence',
          detail:
            'Streams one-to-one and group conversations, emoji reactions, typing indicators, and scheduled message states through Firestore listeners, paired with Firebase Storage file sharing.',
        },
        {
          title: 'AI Writing & Smart Replies',
          detail:
            'Integrates Google Gemini AI to rewrite drafts across multiple tones, generate context-aware smart replies, and summarize long chat threads.',
        },
        {
          title: 'Collaborative AI Group Trip Planner',
          detail:
            'Provides an in-chat AI planning assistant tailored for group threads to help participants organize trip details collaboratively.',
        },
      ],
      techRoles: [
        { name: 'React & TypeScript', role: 'Stateful chat workspace, thread views, and AI tool panels with static type safety.' },
        { name: 'Tailwind CSS', role: 'Responsive messaging layout for desktop and mobile viewports.' },
        { name: 'Firebase (Auth, Firestore, Storage)', role: 'Google OAuth sign-in, real-time message/typing listeners, and file attachment storage.' },
        { name: 'Google Gemini AI', role: 'Multi-tone message rewriting, smart replies, chat summaries, and group trip planning.' },
        { name: 'Cloudflare Pages & Workers', role: 'Frontend hosting and edge serverless execution.' },
      ],
    },
  },
]

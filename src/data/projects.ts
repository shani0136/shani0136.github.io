export interface Project {
  id: string
  number: string
  title: string
  subtitle: string
  type: string
  role?: string
  domainLabel: string
  description: string
  problemSolved: string
  contribution: string
  highlights: string[]
  technologies: string[]
  githubUrl: string
  liveUrl: string
  screenshotUrl?: string
}

export const projects: Project[] = [
  {
    id: 'servicefinder',
    number: '01',
    title: 'ServiceFinder',
    subtitle: 'Local Service Discovery Platform',
    type: 'Personal Project',
    domainLabel: 'servicefinder.service-finder.workers.dev',
    description:
      'A web-based platform designed to help users discover local service providers through organized service categories and provider profiles.',
    problemSolved:
      'Helps local residents quickly locate and connect with nearby service providers without relying on scattered word-of-mouth contacts.',
    contribution:
      'Designed and built the complete platform individually—creating service discovery interfaces, provider profiles, customer access flows, and Cloudflare Workers deployment.',
    highlights: [
      'Organized service categories for straightforward local service discovery.',
      'Dedicated provider profiles presenting service details and communication access.',
      'Built with TypeScript, Firebase, Tailwind CSS, and deployed via Cloudflare Workers.',
    ],
    technologies: ['TypeScript', 'Firebase', 'Vite', 'Tailwind CSS', 'Cloudflare Workers'],
    githubUrl: 'https://github.com/shani0136/ServiceFinder',
    liveUrl: 'https://servicefinder.service-finder.workers.dev/',
    screenshotUrl: '/projects/servicefinder.jpg',
  },
  {
    id: 'smart-complaint-box',
    number: '02',
    title: 'Smart Complaint Box',
    subtitle: 'AI-Assisted Complaint Management Platform',
    type: 'Group Project',
    domainLabel: 'smart-complaint-box-2025.web.app',
    description:
      'An AI-assisted complaint management platform that allows users to submit, categorize, prioritize and track complaints.',
    problemSolved:
      'Replaces manual, unstructured complaint handling with a centralized portal that categorizes, prioritizes, and tracks issue resolution.',
    contribution:
      'Collaborated in a group development team to implement complaint submission, tracking workflows, and AI-assisted classification and prioritization.',
    highlights: [
      'Structured workflow for submitting and tracking complaints end-to-end.',
      'AI-assisted complaint classification and prioritization using the Google Gemini API.',
      'Built collaboratively with React, TypeScript, Firebase, and Tailwind CSS.',
    ],
    technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS', 'Google Gemini API'],
    githubUrl: 'https://github.com/Naseem2917/Smart-Complaint-Box',
    liveUrl: 'https://smart-complaint-box-2025.web.app/',
    screenshotUrl: '/projects/smart-complaint-box.png',
  },
  {
    id: 'whatsapp-clone',
    number: '03',
    title: 'WhatsApp Clone',
    subtitle: 'Real-Time Messaging Web Application',
    type: 'College Hackathon Team Project',
    role: 'Team Leader in a three-member team',
    domainLabel: 'whatsapp-hackthon.web.app',
    description:
      'A team-based messaging web application featuring individual and group conversations, user authentication and real-time messaging.',
    problemSolved:
      'Provides a unified real-time web messaging interface supporting authenticated individual and group conversations.',
    contribution:
      'Served as Team Leader in a three-member team during a college hackathon—coordinating development and integrating Firebase for message synchronization and chat functionality.',
    highlights: [
      'Led a three-member team during a college hackathon to deliver the web application.',
      'Implemented user authentication and real-time message synchronization with Firebase.',
      'Supports both individual chats and group conversations.',
    ],
    technologies: ['React', 'TypeScript', 'Firebase'],
    githubUrl: 'https://github.com/Naseem2917/WhatsApp',
    liveUrl: 'https://whatsapp-hackthon.web.app/',
    screenshotUrl: '/projects/whatsapp-clone.png',
  },
]

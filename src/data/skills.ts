export interface SkillCategory {
  id: string
  title: string
  exposureLabel: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Fundamentals',
    exposureLabel: 'Basic Programming Knowledge',
    skills: ['C', 'C++', 'Python', 'Java'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    exposureLabel: 'Project Exposure',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'TypeScript'],
  },
  {
    id: 'backend',
    title: 'Backend',
    exposureLabel: 'Fundamentals & Exposure',
    skills: ['Node.js', 'Express.js'],
  },
  {
    id: 'database-cloud',
    title: 'Database & Cloud',
    exposureLabel: 'Project Exposure',
    skills: ['Firebase Authentication', 'Cloud Firestore', 'Cloudflare Workers'],
  },
  {
    id: 'ai',
    title: 'AI Technologies',
    exposureLabel: 'Project Exposure',
    skills: ['Google Gemini API', 'Generative AI Tools'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    exposureLabel: 'Daily Workflow',
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'Antigravity IDE'],
  },
]

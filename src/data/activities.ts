export interface ActivityItem {
  id: string
  title: string
  organization: string
  badge: string
  description: string
}

export const activities: ActivityItem[] = [
  {
    id: 'tech-today-2026',
    title: 'IT Quiz Co-coordinator',
    organization: 'Tech Today 2026',
    badge: 'Coordination & Leadership',
    description:
      "Fest Co-coordinator: Managed 3-round college IT Quiz for 40 participants at 'Tech Today 2026'.",
  },
  {
    id: 'vivek-hackathon',
    title: 'Hackathon Participant',
    organization: "Vivek Education Society's Vivek College of Commerce",
    badge: 'Team Collaboration',
    description:
      'Participated in a college hackathon and collaborated on a team-based project.',
  },
]

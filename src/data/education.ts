export interface EducationItem {
  id: string
  degree: string
  college: string
  university: string
  period: string
  status: string
  sgpa: string
  details: string[]
}

export const educationList: EducationItem[] = [
  {
    id: 'bsc-it',
    degree: 'Bachelor of Science in Information Technology (B.Sc. IT)',
    college: "Gokhale Education Society's Shri Bhausaheb Vartak College, Mumbai",
    university: 'University of Mumbai',
    period: 'Expected Graduation: 2027',
    status: 'Third Year · Currently Semester VI',
    sgpa: 'Semester IV SGPA: 9.27 / 10',
    details: [
      'Third-year undergraduate student focusing on programming fundamentals, web technologies, databases, and software development.',
      'Maintaining strong academic performance with a 9.27 / 10 SGPA in Semester IV.',
    ],
  },
]

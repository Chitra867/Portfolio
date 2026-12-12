type SkillGroup = {
  id: string
  title: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: ['C#', 'ASP.NET Core', 'Python', 'Django', 'Node.js'],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    skills: ['Flutter', 'React Native', 'Expo'],
  },
  {
    id: 'data-tools',
    title: 'Data & tools',
    skills: ['SQL Server', 'PostgreSQL', 'Git', 'GitHub', 'Vite', 'ESLint'],
  },
]
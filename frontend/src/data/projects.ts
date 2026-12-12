import type { Project } from '../types/project'

export const projects: Project[] = [
  {
    id: 'django-job-portal',
    title: 'Django Job Portal',
    description:
      'A Django-based platform for discovering jobs, submitting applications, and managing recruitment workflows.',
    technologies: ['Python', 'Django', 'PostgreSQL'],
    githubUrl: 'https://github.com/Chitra867/Django-job-portal',
  },
  {
    id: 'jarvis-ai',
    title: 'JARVIS AI',
    description:
      'A local AI assistant prototype exploring conversations, voice interaction, and task workflows.',
    technologies: ['Python', 'FastAPI', 'Ollama'],
    githubUrl: 'https://github.com/Chitra867/JARVIS-AI',
  },
  {
    id: 'campusconnect',
    title: 'CampusConnect',
    description:
      'A campus event application prototype for discovering events, managing registrations, and organizer workflows.',
    technologies: ['React Native', 'Expo', 'TypeScript'],
    githubUrl: 'https://github.com/Chitra867/CampusConnect',
  },
]
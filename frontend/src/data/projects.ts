import type { Project } from '../types/project'

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === 'string'
}

function isProject(value: unknown): value is Project {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const project = value as Record<string, unknown>

  return (
    typeof project.id === 'string' &&
    typeof project.title === 'string' &&
    typeof project.description === 'string' &&
    Array.isArray(project.technologies) &&
    project.technologies.every(
      (technology: unknown) => typeof technology === 'string',
    ) &&
    isNullableString(project.githubUrl) &&
    isNullableString(project.liveUrl) &&
    isNullableString(project.imageUrl)
  )
}

export async function fetchProjects(
  signal: AbortSignal,
): Promise<Project[]> {
  const response = await fetch('/api/projects', {
    signal,
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Project request failed (${response.status}).`)
  }

  const data: unknown = await response.json()

  if (
    typeof data !== 'object' ||
    data === null ||
    !('projects' in data) ||
    !Array.isArray(data.projects) ||
    !data.projects.every(isProject)
  ) {
    throw new Error('Unexpected projects response.')
  }

  return data.projects
}
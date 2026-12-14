import { useEffect, useState } from 'react'
import { fetchProjects } from '../data/projects'
import type { Project } from '../types/project'

type ProjectsState = {
  projects: Project[]
  isLoading: boolean
  error: string | null
}

export function useProjects() {
  const [requestId, setRequestId] = useState(0)
  const [state, setState] = useState<ProjectsState>({
    projects: [],
    isLoading: true,
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()

    async function loadProjects() {
      try {
        const projects = await fetchProjects(controller.signal)

        if (!controller.signal.aborted) {
          setState({
            projects,
            isLoading: false,
            error: null,
          })
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('Project loading failed:', error)

          setState({
            projects: [],
            isLoading: false,
            error: 'Please try again in a moment.',
          })
        }
      }
    }

    void loadProjects()

    return () => controller.abort()
  }, [requestId])

  function retry() {
    setState({
      projects: [],
      isLoading: true,
      error: null,
    })

    setRequestId((value) => value + 1)
  }

  return { ...state, retry }
}
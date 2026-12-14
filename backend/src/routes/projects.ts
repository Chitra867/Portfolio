import { Router } from 'express'
import { pool } from '../db/pool.js'
import type { PublicProject } from '../types/project.js'

const projectsRouter = Router()

projectsRouter.get('/', async (_request, response) => {
  const result = await pool.query<PublicProject>(`
    SELECT
      id,
      title,
      description,
      technologies,
      github_url AS "githubUrl",
      live_url AS "liveUrl",
      image_url AS "imageUrl"
    FROM public.projects
    WHERE is_published = TRUE
    ORDER BY display_order ASC, created_at DESC, id ASC
  `)

  response.json({
    projects: result.rows,
  })
})

export default projectsRouter
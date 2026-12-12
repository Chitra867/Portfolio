import { pool } from '../db/pool.js'

type SeedProject = {
  id: string
  title: string
  description: string
  technologies: string[]
  githubUrl: string | null
}

// Keep these IDs stable when rerunning the seed.
const initialProjects: SeedProject[] = [
  {
    id: '2b79bdbc-0e58-44f1-9c56-3bed327624a1',
    title: 'Django Job Portal',
    description:
      'A Django-based platform for discovering jobs, submitting applications, and managing recruitment workflows.',
    technologies: ['Python', 'Django', 'PostgreSQL'],
    githubUrl: 'https://github.com/Chitra867/Django-job-portal',
  },
  {
    id: 'cfae6597-e176-4d48-928e-15b23bea2f71',
    title: 'JARVIS AI',
    description:
      'A local AI assistant prototype exploring conversations, voice interaction, and task workflows.',
    technologies: ['Python', 'FastAPI', 'Ollama'],
    githubUrl: 'https://github.com/Chitra867/JARVIS-AI',
  },
  {
    id: 'f269b230-b292-4a76-8eb2-bbd27ea35e72',
    title: 'CampusConnect',
    description:
      'A campus event application prototype for discovering events, managing registrations, and organizer workflows.',
    technologies: ['React Native', 'Expo', 'TypeScript'],
    githubUrl: 'https://github.com/Chitra867/CampusConnect',
  },
]

const insertProjectSql = `
  INSERT INTO public.projects (
    id,
    title,
    description,
    technologies,
    github_url,
    is_published,
    display_order
  )
  VALUES ($1, $2, $3, $4::text[], $5, TRUE, $6)
  ON CONFLICT (id) DO NOTHING
`

async function seedProjects(): Promise<void> {
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    let inserted = 0

    for (const [index, project] of initialProjects.entries()) {
      const result = await client.query(insertProjectSql, [
        project.id,
        project.title,
        project.description,
        project.technologies,
        project.githubUrl,
        index + 1,
      ])

      inserted += result.rowCount ?? 0
    }

    const summary = await client.query(`
      SELECT title, is_published, display_order
      FROM public.projects
      ORDER BY display_order, title
    `)

    await client.query('COMMIT')

    console.log(`Inserted: ${inserted}`)
    console.log(`Skipped: ${initialProjects.length - inserted}`)
    console.table(summary.rows)
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}

try {
  await seedProjects()
} catch (error) {
  const message =
    error instanceof Error ? error.message : 'Unknown seed error'

  console.error('Project seed failed:', message)
  process.exitCode = 1
} finally {
  await pool.end()
}
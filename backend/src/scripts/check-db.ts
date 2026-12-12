import { pool } from '../db/pool.js'

type DatabaseCheckRow = {
  database_name: string
  database_user: string
}

try {
  const result = await pool.query<DatabaseCheckRow>(
    'SELECT current_database() AS database_name, current_user AS database_user',
  )

  console.log('PostgreSQL connection successful.')
  console.table(result.rows)
} catch (error) {
  const message =
    error instanceof Error ? error.message : 'Unknown database error'

  console.error('PostgreSQL connection failed:', message)
  process.exitCode = 1
} finally {
  await pool.end()
}
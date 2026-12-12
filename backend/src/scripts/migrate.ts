import { fileURLToPath } from 'node:url'
import { runner } from 'node-pg-migrate'
import { env } from '../config/env.js'

try {
  console.log(`Running migrations for ${env.database.name}...`)

  const migrations = await runner({
    databaseUrl: {
      host: env.database.host,
      port: env.database.port,
      database: env.database.name,
      user: env.database.user,
      password: env.database.password,
      connectionTimeoutMillis: 5000,
    },
    dir: fileURLToPath(new URL('../../migrations/', import.meta.url)),
    migrationsTable: 'pgmigrations',
    direction: 'up',
    singleTransaction: true,
    checkOrder: true,
  })

  console.log(`Applied ${migrations.length} migration(s).`)
} catch (error) {
  const message =
    error instanceof Error ? error.message : 'Unknown migration error'

  console.error('Database migration failed:', message)
  process.exitCode = 1
}
import { Pool } from 'pg'
import { env } from '../config/env.js'

export const pool = new Pool({
  host: env.database.host,
  port: env.database.port,
  database: env.database.name,
  user: env.database.user,
  password: env.database.password,
  max: 5,
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: 30000,
})

pool.on('error', (error: Error) => {
  console.error('Unexpected PostgreSQL pool error:', error.message)
})
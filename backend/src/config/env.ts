import { config } from 'dotenv'

config({
  path: new URL('../../.env', import.meta.url),
  quiet: true,
})

function requiredEnv(key: string): string {
  const value = process.env[key]

  if (value === undefined || value.trim() === '') {
    throw new Error(`${key} is required.`)
  }

  return value
}

function readPort(key: string, fallback: number): number {
  const value = Number(process.env[key] ?? fallback)

  if (!Number.isInteger(value) || value < 1 || value > 65535) {
    throw new Error(`${key} must be an integer between 1 and 65535.`)
  }

  return value
}

const host = (process.env.HOST ?? '127.0.0.1').trim()

if (!host) {
  throw new Error('HOST must not be empty.')
}

export const env = {
  host,
  port: readPort('PORT', 4000),
  database: {
    host: requiredEnv('PGHOST').trim(),
    port: readPort('PGPORT', 5432),
    name: requiredEnv('PGDATABASE').trim(),
    user: requiredEnv('PGUSER').trim(),
    password: requiredEnv('PGPASSWORD'),
  },
}
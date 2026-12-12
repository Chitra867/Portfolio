import { config } from 'dotenv'

config({
  path: new URL('../../.env', import.meta.url),
  quiet: true,
})

const host = (process.env.HOST ?? '127.0.0.1').trim()
const port = Number(process.env.PORT ?? '4000')

if (!host) {
  throw new Error('HOST must not be empty.')
}

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.')
}

export const env = {
  host,
  port,
}
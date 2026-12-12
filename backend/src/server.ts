import { env } from './config/env.js'
import app from './app.js'

app.listen(env.port, env.host, () => {
  const address = `http://${env.host}:${env.port}`

  console.log(`Portfolio API running at ${address}`)
  console.log(`Health check: ${address}/api/health`)
})
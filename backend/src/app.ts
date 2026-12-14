import express from 'express'
import type { ErrorRequestHandler } from 'express'
import projectsRouter from './routes/projects.js'

const app = express()

app.disable('x-powered-by')

app.get('/api/health', (_request, response) => {
  response.status(200).json({
    status: 'ok',
    message: 'Portfolio API is running',
  })
})

app.use('/api/projects', projectsRouter)

const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _request,
  response,
  next,
) => {
  if (response.headersSent) {
    next(error)
    return
  }

  const message =
    error instanceof Error ? error.message : 'Unknown error'

  console.error('API request failed:', message)

  response.status(500).json({
    message: 'Something went wrong. Please try again later.',
  })
}

app.use(errorHandler)

export default app
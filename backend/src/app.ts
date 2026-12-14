import express from 'express'
import type { ErrorRequestHandler } from 'express'
import projectsRouter from './routes/projects.js'
import contactRouter from './routes/contact.js'

const app = express()

app.disable('x-powered-by')

app.get('/api/health', (_request, response) => {
  response.status(200).json({
    status: 'ok',
    message: 'Portfolio API is running',
  })
})

app.use('/api/projects', projectsRouter)
app.use('/api/contact', contactRouter)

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

  const errorType =
    typeof error === 'object' &&
    error !== null &&
    'type' in error
      ? error.type
      : undefined

  if (errorType === 'entity.parse.failed') {
    response.status(400).json({
      message: 'The request contains invalid JSON.',
    })
    return
  }

  if (errorType === 'entity.too.large') {
    response.status(413).json({
      message: 'The request body is too large.',
    })
    return
  }

  if (
    errorType === 'charset.unsupported' ||
    errorType === 'encoding.unsupported'
  ) {
    response.status(415).json({
      message: 'Use supported UTF-8 JSON encoding.',
    })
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
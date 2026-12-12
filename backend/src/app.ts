import express from 'express'

const app = express()

app.disable('x-powered-by')

app.get('/api/health', (_request, response) => {
  response.status(200).json({
    status: 'ok',
    message: 'Portfolio API is running',
  })
})

export default app
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import { z } from 'zod'
import { pool } from '../db/pool.js'
import { contactMessageSchema } from '../schemas/contact.js'

const contactRouter = express.Router()

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    message: 'Too many attempts. Please try again later.',
  },
})

contactRouter.post(
  '/',
  contactLimiter,

  (request, response, next) => {
    if (request.is('application/json') === false) {
      response.status(415).json({
        message: 'Send the request as application/json.',
      })
      return
    }

    next()
  },

  express.json({ limit: '10kb' }),

  async (request, response) => {
    const result = contactMessageSchema.safeParse(request.body)

    if (!result.success) {
      response.status(400).json({
        message: 'Please check the contact form fields.',
        errors: z.flattenError(result.error).fieldErrors,
      })
      return
    }

    const { name, email, message } = result.data

    await pool.query(
      `
        INSERT INTO public.contact_messages (name, email, message)
        VALUES ($1, $2, $3)
      `,
      [name, email, message],
    )

    response.status(201).json({
      message: 'Your message has been received. Thank you!',
    })
  },
)

export default contactRouter
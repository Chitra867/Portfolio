import { z } from 'zod'

const formText = z
  .string()
  .trim()
  .refine((value) => !value.includes('\0'), {
    error: 'Text contains an unsupported character.',
  })

export const contactMessageSchema = z.strictObject({
  name: formText
    .min(1, 'Enter your name.')
    .max(100, 'Use 100 characters or fewer.'),

  email: formText
    .max(254, 'Use 254 characters or fewer.')
    .pipe(z.email({ error: 'Enter a valid email address.' })),

  message: formText
    .min(10, 'Use at least 10 characters.')
    .max(1000, 'Use 1000 characters or fewer.'),
})
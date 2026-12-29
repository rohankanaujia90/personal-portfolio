import express from 'express'
import { connectDB } from './db.js'
import Project from './models/Project.js'
import Message from './models/Message.js'

const MAX_MESSAGES_PER_HOUR = 30

const app = express()
app.use(express.json({ limit: '10kb' }))
app.use('/api', async (req, res, next) => {
  await connectDB()
  next()
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.get('/api/projects', async (req, res) => {
  const projects = await Project.find().sort({ order: 1 }).select('-_id -__v -createdAt -updatedAt')
  // Vercel serves the saved copy for a minute, which keeps the page fast
  res.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=600')
  res.json(projects)
})

app.post('/api/messages', async (req, res) => {
  const { name, email, message, website } = req.body ?? {}
  // "website" is hidden on the page, so only bots fill it in
  if (website) return res.status(201).json({ message: 'Message sent' })

  const doc = new Message({ name, email, message })
  await doc.validate()

  const lastHour = new Date(Date.now() - 60 * 60 * 1000)
  if (await Message.countDocuments({ createdAt: { $gt: lastHour } }) >= MAX_MESSAGES_PER_HOUR) {
    return res.status(429).json({ message: 'Too many messages right now. Please send an email instead.' })
  }
  await doc.save()
  res.status(201).json({ message: 'Message sent' })
})

app.use('/api', (req, res) => {
  res.status(404).json({ message: 'Not found' })
})

// Express recognises an error handler by its four arguments
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(e => e.message).join('. ')
    return res.status(400).json({ message })
  }
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: 'Invalid request' })
  }
  console.error(err.message)
  res.status(500).json({ message: 'Server error' })
})

export default app

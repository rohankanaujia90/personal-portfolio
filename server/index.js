// Runs the site without Vercel: the API and the built React app on one port
import path from 'node:path'
import express from 'express'
import app from './app.js'
import { connectDB } from './db.js'

const PORT = process.env.PORT || 5000
app.use(express.static(path.join(import.meta.dirname, '..', 'dist')))

try {
  await connectDB()
  console.log('MongoDB connected')
} catch (err) {
  console.error('MongoDB is not connected:', err.message)
}
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))

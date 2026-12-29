// Copies data/projects.json into MongoDB. Run it again after editing the file.
import { readFile } from 'node:fs/promises'
import mongoose from 'mongoose'
import { connectDB } from './db.js'
import Project from './models/Project.js'

const projects = JSON.parse(await readFile(new URL('../data/projects.json', import.meta.url), 'utf8'))

await connectDB()
for (const [order, project] of projects.entries()) {
  await Project.replaceOne({ slug: project.slug }, { ...project, order }, { upsert: true, runValidators: true })
}
await Project.deleteMany({ slug: { $nin: projects.map(p => p.slug) } })
console.log(`${projects.length} projects saved`)
await mongoose.disconnect()

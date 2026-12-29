import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import Message from '../models/Message.js'
import Project from '../models/Project.js'

const root = new URL('../../', import.meta.url)
const projects = JSON.parse(readFileSync(new URL('data/projects.json', root), 'utf8'))

test('every project is valid, unique and has its image', async () => {
  assert.equal(new Set(projects.map(p => p.slug)).size, projects.length)
  for (const project of projects) {
    await new Project(project).validate()
    if (project.image) assert.ok(existsSync(new URL(`public${project.image}`, root)), project.image)
  }
})

test('messages need a name, a real email and text', async () => {
  const valid = { name: ' Asha ', email: 'Asha@Example.com', message: 'Hello' }
  const message = new Message(valid)
  await message.validate()
  assert.equal(message.name, 'Asha')
  assert.equal(message.email, 'asha@example.com')

  for (const change of [{ name: ' ' }, { email: 'asha' }, { email: { $ne: '' } }, { message: '' }, { message: 'a'.repeat(2001) }]) {
    await assert.rejects(new Message({ ...valid, ...change }).validate())
  }
})

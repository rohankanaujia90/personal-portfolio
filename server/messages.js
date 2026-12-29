// Prints the latest messages from the contact form
import mongoose from 'mongoose'
import { connectDB } from './db.js'
import Message from './models/Message.js'

await connectDB()
const messages = await Message.find().sort({ createdAt: -1 }).limit(20)
for (const { name, email, message, createdAt } of messages) {
  console.log(`\n${createdAt.toLocaleString('en-IN')}  ${name} <${email}>\n${message}`)
}
console.log(`\n${messages.length} messages`)
await mongoose.disconnect()

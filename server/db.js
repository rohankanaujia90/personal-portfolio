import 'dotenv/config'
import mongoose from 'mongoose'

let connecting

// Serverless functions are reused between requests, so keep one connection
export function connectDB() {
  if (mongoose.connection.readyState === 1) return Promise.resolve()
  if (!process.env.MONGO_URI) return Promise.reject(new Error('MONGO_URI is not set'))

  connecting ??= mongoose
    .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000, maxPoolSize: 5 })
    .finally(() => { connecting = undefined })
  return connecting
}

import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  tech: [String],
  image: String,
  liveUrl: String,
  codeUrl: String,
  order: { type: Number, default: 0 },
}, { timestamps: true })

export default mongoose.model('Project', projectSchema)

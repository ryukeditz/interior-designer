import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    location: String,
    year: String,
    category: String,
    client: String,
    size: String,
    description: String,
    statement: String,
    concept: String,
    process: String,
    materials: [String],
    images: [String],
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Project || mongoose.model('Project', ProjectSchema);

import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    technologies: [{ type: String, trim: true }],
    image: { type: String, trim: true },
    githubUrl: { type: String, trim: true },
    liveDemoUrl: { type: String, trim: true },
    category: { type: String, trim: true },
    featured: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
    isEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

projectSchema.index({ displayOrder: 1, featured: -1 });

export default mongoose.model('Project', projectSchema);

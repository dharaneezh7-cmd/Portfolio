import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true },
    company: { type: String, trim: true },
    location: { type: String, trim: true },
    startDate: { type: String, trim: true },
    endDate: { type: String, trim: true },
    description: { type: String, trim: true },
    highlights: [{ type: String, trim: true }],
    technologies: [{ type: String, trim: true }],
    displayOrder: { type: Number, default: 0 },
    isEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

experienceSchema.index({ displayOrder: 1 });

export default mongoose.model('Experience', experienceSchema);

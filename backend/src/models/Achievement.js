import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    issuer: { type: String, trim: true },
    date: { type: String, trim: true },
    url: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
    isEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

achievementSchema.index({ displayOrder: 1 });

export default mongoose.model('Achievement', achievementSchema);

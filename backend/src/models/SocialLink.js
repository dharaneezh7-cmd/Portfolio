import mongoose from 'mongoose';

const socialLinkSchema = new mongoose.Schema(
  {
    platform: { type: String, required: true, trim: true },
    label: { type: String, trim: true },
    url: { type: String, required: true, trim: true },
    icon: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
    isEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

socialLinkSchema.index({ displayOrder: 1 });

export default mongoose.model('SocialLink', socialLinkSchema);

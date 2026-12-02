import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    greeting: { type: String, default: "Hi, I'm", trim: true },
    roles: [{ type: String, trim: true }],
    headline: { type: String, trim: true },
    description: { type: String, trim: true },
    profileImage: { type: String, trim: true },
    resumeUrl: { type: String, trim: true },
    ctaPrimaryText: { type: String, default: 'Explore My Work' },
    ctaPrimaryLink: { type: String, default: '/projects' },
    ctaSecondaryText: { type: String, default: 'Contact Me' },
    ctaSecondaryLink: { type: String, default: '/contact' },
    heroTags: [{ type: String, trim: true }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);

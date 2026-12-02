import mongoose from 'mongoose';

const customPageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, lowercase: true },
    path: { type: String, required: true, trim: true }, // e.g. /investment
    navLabel: { type: String, trim: true },
    sectionLabel: { type: String, trim: true },
    heading: { type: String, trim: true },
    accent: { type: String, trim: true },
    subheading: { type: String, trim: true },
    template: { type: String, enum: ['circular', 'cards'], default: 'circular' },
    enabled: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

customPageSchema.index({ path: 1 }, { unique: true });
customPageSchema.index({ slug: 1 }, { unique: true });

export default mongoose.model('CustomPage', customPageSchema);

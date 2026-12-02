import mongoose from 'mongoose';

const aboutSchema = new mongoose.Schema(
  {
    title: { type: String, default: 'About Me' },
    subtitle: { type: String, trim: true },
    paragraphs: [{ type: String, trim: true }],
    highlights: [
      {
        label: { type: String, trim: true },
        value: { type: String, trim: true },
      },
    ],
    image: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
    isEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('About', aboutSchema);

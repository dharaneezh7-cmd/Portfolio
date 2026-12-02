import mongoose from 'mongoose';

const customPageItemSchema = new mongoose.Schema(
  {
    page: { type: mongoose.Schema.Types.ObjectId, ref: 'CustomPage', required: true },
    pagePath: { type: String, trim: true }, // convenience for querying by path
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true },
    description: { type: String, trim: true },
    meta: [{ type: String, trim: true }],
    footer: { type: String, trim: true },
    image: { type: String, trim: true },
    link: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
    isEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

customPageItemSchema.index({ page: 1, displayOrder: 1 });
customPageItemSchema.index({ pagePath: 1, displayOrder: 1 });

export default mongoose.model('CustomPageItem', customPageItemSchema);

import mongoose from 'mongoose';

const sectionSettingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, trim: true },
    label: { type: String, required: true, trim: true },
    path: { type: String, trim: true },
    enabled: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

sectionSettingSchema.index({ displayOrder: 1 });

export default mongoose.model('SectionSetting', sectionSettingSchema);

import mongoose from 'mongoose';

const contactInformationSchema = new mongoose.Schema(
  {
    email: { type: String, trim: true },
    phone: { type: String, trim: true },
    location: { type: String, trim: true },
    headline: { type: String, trim: true },
    subtext: { type: String, trim: true },
    availability: { type: String, trim: true },
    isEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('ContactInformation', contactInformationSchema);

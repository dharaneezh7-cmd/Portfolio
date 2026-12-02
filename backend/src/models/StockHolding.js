import mongoose from 'mongoose';

const stockHoldingSchema = new mongoose.Schema(
  {
    symbol: { type: String, required: true, trim: true, uppercase: true },
    buyPrice: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 0 },
    notes: { type: String, trim: true, default: '' },
    displayOrder: { type: Number, default: 0 },
    isEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('StockHolding', stockHoldingSchema);

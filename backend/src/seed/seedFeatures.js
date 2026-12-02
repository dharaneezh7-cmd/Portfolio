import dotenv from 'dotenv';
import mongoose from 'mongoose';
import CustomPage from '../models/CustomPage.js';
import CustomPageItem from '../models/CustomPageItem.js';
import { featureItems, featurePage } from './featuresData.js';

dotenv.config();

const seedFeatures = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not defined');
  await mongoose.connect(uri);

  console.log('Connected to MongoDB. Seeding Features page...');

  const page = await CustomPage.findOneAndUpdate(
    { slug: featurePage.slug },
    { $set: featurePage },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );

  await CustomPageItem.deleteMany({ page: page._id });
  await CustomPageItem.insertMany(
    featureItems.map((item, index) => ({
      ...item,
      page: page._id,
      pagePath: page.path,
      displayOrder: index + 1,
      isEnabled: true,
    }))
  );

  console.log(`Features page ready at ${page.path} with ${featureItems.length} items.`);
  await mongoose.disconnect();
};

seedFeatures().catch(async (err) => {
  console.error('Features seed failed:', err);
  try {
    await mongoose.disconnect();
  } catch {}
  process.exit(1);
});

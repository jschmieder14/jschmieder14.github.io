import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Honor from '../../models/honors.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const honorsData = [
  {
    title: "Dean's Scholarship Recipient",
    year: 2022
  },
  {
    title: "Phi Beta Kappa Honors Society",
    year: 2020
  },
  {
    title: "Rob Stupka Memorial Scholarship Recipient",
    year: 2018
  }
];

const seedHonors = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Honor.deleteMany({});
    console.log('🗑️ Cleared honors collection');

    await Honor.insertMany(honorsData);
    console.log(`✨ Seeded ${honorsData.length} honors`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedHonors();

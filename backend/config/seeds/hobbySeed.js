import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Hobby from '../../models/hobby.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const hobbyData = [
  {
    category: "Trumpet",
    interests: ["Cyclone Marching Band", "Jazz Band"]
  },
  {
    category: "Sports",
    interests: ["Football", "Baseball", "Weightlifting", "Golf"]
  },
  {
    category: "Reading",
    interests: ["Star Wars", "Classics", "History", "Math", "Physics"]
  }
];

const seedHobbies = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Hobby.deleteMany({});
    console.log('🗑️ Cleared hobbies collection');

    await Hobby.insertMany(hobbyData);
    console.log(`✨ Seeded ${hobbyData.length} hobby categories`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedHobbies();

import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Involvement from '../../models/involvement.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const involvementData = [
  { organization: "University of Toledo Graduate Student Association", dateRange: "2024–Present" },
  { organization: "Council of Biomedical Graduate Students", dateRange: "2024–Present" },
  { organization: "American Medical Association", dateRange: "2022–Present" },
  { organization: "Medically Oriented Outdoor Situational Education (MOOSE) Club", dateRange: "2022–Present" },
  { organization: "Business of Medicine Club", dateRange: "2022–2024" }
];

const seedInvolvement = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Involvement.deleteMany({});
    console.log('Cleared involvement collection');

    await Involvement.insertMany(involvementData);
    console.log(`Seeded ${involvementData.length} involvement entries`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedInvolvement();

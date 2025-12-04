import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Membership from '../../models/membership.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const membershipData = [
  { organization: "American Medical Association", dateRange: "2022–Present" },
  { organization: "American Physician Scientist Association", dateRange: "2022–Present" },
  { organization: "Order of the Engineer", dateRange: "2022–Present" },
  { organization: "American Society of Biochemistry and Molecular Biology", dateRange: "2019–2021" }
];

const seedMemberships = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Membership.deleteMany({});
    console.log('Cleared membership collection');

    await Membership.insertMany(membershipData);
    console.log(`Seeded ${membershipData.length} membership entries`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedMemberships();

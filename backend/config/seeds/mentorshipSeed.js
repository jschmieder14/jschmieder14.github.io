import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Mentorship from '../../models/mentorship.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const mentorshipData = [
  {
    name: "Sana Siddiqui",
    degree: "Master of Science, Biomedical Science",
    dates: "September 2024–Present",
    status: "Graduate Student, The University of Toledo",
    mentorContext: "The University of Toledo – Research Assistant (2022–Present)"
  },
  {
    name: "Colton Smock",
    degree: "Master of Science, Biomedical Science",
    dates: "September 2024–Present",
    status: "Graduate Student, The University of Toledo",
    mentorContext: "The University of Toledo – Research Assistant (2022–Present)"
  },
  {
    name: "Michael Petrovski",
    degree: "Doctor of Medicine",
    dates: "May 2024–Present",
    status: "Medical Student, The University of Toledo",
    mentorContext: "The University of Toledo – Research Assistant (2022–Present)"
  },
  {
    name: "Khalil El Dairi",
    degree: "Doctor of Medicine",
    dates: "September 2023–Present",
    status: "Medical Student, The University of Toledo",
    mentorContext: "The University of Toledo – Research Assistant (2022–Present)"
  },
  {
    name: "Annah Anyam Afah",
    degree: "Master of Science, Biomedical Science",
    dates: "September 2023–July 2024",
    status: "Graduate Student, The University of Toledo",
    mentorContext: "The University of Toledo – Research Assistant (2022–Present)"
  }
];

const seedMentorships = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Mentorship.deleteMany({});
    console.log('🗑️ Cleared mentorship collection');

    await Mentorship.insertMany(mentorshipData);
    console.log(`✨ Seeded ${mentorshipData.length} mentorship entries`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedMentorships();

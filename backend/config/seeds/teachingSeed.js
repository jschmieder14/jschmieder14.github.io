import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Teaching from '../../models/teaching.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const teachingData = [
  {
    institution: "The University of Toledo",
    dateRange: "2022–Present",
    courses: [
      {
        title: `SOMN 702, "Data Science and Publishing Experience," Pre-Clinical Elective Course`,
        role: "Student Mentor",
        dateRange: "January 2025–May 2025",
        responsibilities: [
          "Lead groups of students through idea generation for research",
          "Provided guidance in data interpretation"
        ]
      },
      {
        title: `SOMN 619, "Research Exploration I: Hypothesis to Submission," Pre-Clinical Elective Course`,
        role: "Student Mentor",
        dateRange: "January 2025–May 2025",
        responsibilities: [
          "Provided mentorship to students in developing research hypotheses",
          "Aided students in study design and statistical analysis"
        ]
      },
      {
        title: `NSCI 3050, "Fundamentals of Neuroscience II," Undergraduate Course`,
        role: "Teaching Assistant",
        dateRange: "August 2024–December 2024",
        responsibilities: [
          "Taught neuroscience students principles of the sensory and motor system",
          "Wrote homework assignments and examination questions"
        ]
      }
    ]
  },
  {
    institution: "Iowa State University",
    dateRange: "2018–2022",
    courses: [
      {
        title: `Honors 121, "First-Year Honors Seminar," Undergraduate Course`,
        role: "Teaching Assistant",
        dateRange: "August 2018–December 2018",
        responsibilities: [
          "Introduced students to the Honors Program at Iowa State University",
          "Prepared resources for students to be successful in an undergraduate education"
        ]
      }
    ]
  }
];

const seedTeaching = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Teaching.deleteMany({});
    console.log('🗑️ Cleared teaching collection');

    await Teaching.insertMany(teachingData);
    console.log(`✨ Seeded ${teachingData.length} teaching institutions with ${teachingData.reduce((sum, t) => sum + t.courses.length, 0)} courses`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedTeaching();

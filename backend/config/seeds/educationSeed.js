import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Education from '../../models/education.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const educationData = [
  {
    institution: "The University of Toledo College of Medicine and Life Sciences",
    degree: "Doctor of Medicine",
    expectedYear: "expected 2029",
    dateRange: "August 2022 – Present"
  },
  {
    institution: "The University of Toledo College of Medicine and Life Sciences",
    degree: "Doctor of Philosophy, Bioinformatics",
    expectedYear: "expected 2029",
    dateRange: "August 2022 – Present",
    dissertation: "Employing multimodal assessment towards the development and assessment of state-of-the-art machine learning based clinical decision support systems for generalized anxiety disorder"
  },
  {
    institution: "Iowa State University College of Engineering",
    degree: "Master of Science, Mechanical Engineering",
    dateRange: "August 2021 – May 2022",
    details: [
      "Minor in Applied Mathematics",
      "Thesis: On-Body Trials for Wearable Laser Induced Graphene Biosensors"
    ]
  },
  {
    institution: "Iowa State University College of Liberal Arts and Sciences",
    degree: "Bachelor of Science, Biochemistry",
    distinction: "summa cum laude, honors",
    dateRange: "August 2017 – May 2021",
    details: ["Minor in Physics", "Dean’s List each semester"]
  }
];

const seedEducation = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Education.deleteMany({});
    console.log('Cleared education collection');

    await Education.insertMany(educationData);
    console.log(`Seeded ${educationData.length} education entries`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedEducation();

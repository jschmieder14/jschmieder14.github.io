import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Professional from '../../models/professional.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const seedData = [
  {
    organization: "Academic Enrichment Center",
    role: "Peer Mentor",
    dateRange: "June 2024–Present",
    responsibilities: [
      { text: "Provided individualized teaching and tutoring services to medical students" },
      { text: "Advised changes and updates to extracurricular activities in the MD program" }
    ]
  },
  {
    organization: "Little Chute Area School District",
    role: "LCCPA/Flex Academy Governance Council Member",
    dateRange: "June 2024–Present",
    responsibilities: [
      { text: "Work with other board members to approve budgets and assess contracts" },
      { text: "Listen to student and teacher feedback to improve education quality" }
    ]
  },
  {
    organization: "Publication Team",
    role: "Team Lead",
    dateRange: "October 2023–Present",
    responsibilities: [
      { text: "Advised medical students on writing and analyzing research papers" },
      { text: "Provided data analysis and revisions to manuscripts" },
      { text: "Aided students in generating research questions and submitting papers" }
    ]
  },
  {
    organization: "[translate:The University of Toledo Journal of Medical Sciences]",
    role: "Student Reviewer",
    dateRange: "October 2022–Present",
    responsibilities: [
      { text: "Give feedback to researchers on their manuscripts" },
      { text: "Provide suggestions for manuscript acceptance to the journal" }
    ]
  },
  {
    organization: "Interprofessional Approach to Patient Care Program",
    role: "Student",
    dateRange: "August 2022–May 2023",
    responsibilities: [
      { text: "Collaborate with professional students in various health profession programs" },
      { text: "Understand the role of each health professional in the continuum of care" },
      { text: "Apply effective communication to ensure high quality patient care" }
    ]
  },
  {
    organization: "CYstarters",
    role: "Student",
    dateRange: "June 2021–August 2021",
    responsibilities: [
      { text: "Learn about and explore the details about founding and running a company" },
      { text: "Collaborated with other entrepreneurs to enhance personal skills" },
      { text: "Applied new knowledge about business to a self-owned start-up" }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    await Professional.deleteMany({});
    console.log('Cleared existing professionals');
    
    await Professional.insertMany(seedData);
    console.log('Seeded professional data');
    
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();

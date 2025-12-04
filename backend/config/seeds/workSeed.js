import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Work from '../../models/work.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const workData = [
  {
    employer: "Toledo Mud Hens",
    role: "Grounds Crew",
    dateRange: "March 2024–Present",
    location: "Toledo, OH",
    responsibilities: [
      "Prepare details pregame for baseball games",
      "Work with others to manage time and task completion",
      "Collaborate with other departments to develop unique promotional materials"
    ]
  },
  {
    employer: "Varsity Music, Inc.",
    role: "Chief Executive Officer",
    dateRange: "May 2021–Present",
    location: "Toledo, OH",
    responsibilities: [
      "Lead a team of different professionals to coordinate all aspects of business",
      "Develop relationships with customers that lead to trust in the business brand",
      "Secure outside funding for early-stage business operations",
      "Aid in product research, development, engineering, production, and revision",
      "Evaluate opportunities in music technology via customer discovery",
      "Coordinate a seamless transition between hardware and software"
    ],
    grants: [
      {
        title: "Proof of Commercial Relevance Grant 2022",
        organization: "Iowa Economic Development Authority"
      }
    ]
  },
  {
    employer: "Amerequip Corporation",
    role: "Manufacturing Engineer",
    dateRange: "May 2018–August 2018",
    location: "Kiel, WI",
    responsibilities: [
      "Used visual basic to automate data analysis",
      "Developed optimized and standard workspaces",
      "Used time studies and spaghetti diagrams to analyze processes"
    ]
  }
];

const seedWork = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Work.deleteMany({});
    console.log('Cleared work collection');

    await Work.insertMany(workData);
    console.log(`Seeded ${workData.length} work entries`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedWork();

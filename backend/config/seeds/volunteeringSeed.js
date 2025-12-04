import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Volunteering from '../../models/volunteering.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const volunteeringData = [
  {
    role: "Community Care Clinics",
    hours: "50 Hours",
    dateRange: "2024–Present",
    responsibilities: [
      "Provided patient care to underserved community members cost free",
      "Collaborated with other health professionals to provide comprehensive care",
      "Discussed and created care plans for a wide variety of patient cases",
      "Taught clinical decision making and physical examination skills to pre-clinical medical students"
    ]
  },
  {
    role: "Interprofessional Immersive Simulation Center",
    hours: "4 Hours",
    dateRange: "2024–Present",
    responsibilities: [
      "Aided in running simulations for high school students through residents",
      "Provided set up and tear down of surgical experiences for students"
    ]
  },
  {
    role: "Halloween Carnival",
    hours: "8 Hours",
    dateRange: "2022–Present",
    responsibilities: [
      "Led carnival games for students in the Toledo area",
      "Aided in event set up and tear down"
    ]
  },
  {
    role: "Midwest Medical Wilderness Adventure Race (MedWAR)",
    hours: "12 Hours",
    dateRange: "2022–Present",
    responsibilities: [
      "Guided participants through a trail of outdoor medical emergency scenarios",
      "Prepared and delivered scenario materials to stations along the course"
    ]
  },
  {
    role: "CYstarters Mentor",
    hours: "14 Hours",
    dateRange: "2021–Present",
    responsibilities: [
      "Give peer advice to students in the process of creating start-ups",
      "Build professional networks between students and business professionals"
    ]
  },
  {
    role: "SHOP Food Pantry",
    hours: "4 Hours",
    dateRange: "2020",
    responsibilities: [
      "Document weight of items taken by visitors",
      "Stock shelves with food donations"
    ]
  },
  {
    role: "First LEGO League",
    hours: "8 Hours",
    dateRange: "2020",
    responsibilities: [
      "Aid student teams through the tournament schedule",
      "Provide resources to teams to maintain smooth tournament functions"
    ]
  },
  {
    role: "Destination Imagination",
    hours: "70 Hours",
    dateRange: "2018–Present",
    responsibilities: [
      "Assess the work of 2nd-12th graders in their creative solution to a technical challenge",
      "Oversaw and coordinated scoring from multiple appraisers",
      "Met with and disclosed scores to team members"
    ]
  }
];

const seedVolunteering = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Volunteering.deleteMany({});
    console.log('Cleared volunteering collection');

    await Volunteering.insertMany(volunteeringData);
    console.log(`Seeded ${volunteeringData.length} volunteering entries`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedVolunteering();

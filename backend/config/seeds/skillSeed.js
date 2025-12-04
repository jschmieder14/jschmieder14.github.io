import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Skill from '../../models/skills.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const skillsData = [
  {
    category: "Engineering Procedures",
    skills: [
      "Python",
      "HTML",
      "CSS",
      "JavaScript",
      "Linux",
      "Visual Basic for Applications (VBA)",
      "MATLAB",
      "Flutter",
      "Dart",
      "Computer Aided Design (CAD)",
      "Stereolithography (SLA)",
      "Fused Deposition Modeling (FDM)",
      "Lean Manufacturing",
      "Laser Engraving",
      "Oxygen Plasma Generation",
      "Vector Graphics Software"
    ]
  },
  {
    category: "Human Procedures",
    skills: ["Blood pressure", "Physical exam"]
  },
  {
    category: "In vitro",
    skills: [
      "Polymerase Chain Reaction (PCR)",
      "Agarose Gel Electrophoresis",
      "Polyacrylamide Gel Electrophoresis (PAGE)",
      "ELISA",
      "Maxi/Mini/Midiprep",
      "Bacterial Culture",
      "Western Blotting",
      "Electrochemistry"
    ]
  }
];

const seedSkills = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Skill.deleteMany({});
    console.log('Cleared skills collection');

    await Skill.insertMany(skillsData);
    console.log(`Seeded ${skillsData.length} skill categories`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedSkills();

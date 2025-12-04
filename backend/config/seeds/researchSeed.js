import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Research from '../../models/research.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const researchData = {
  experiences: [
    {
      id: 1,
      institution: "The University of Toledo, Department of Bioinformatics",
      role: "Graduate Research Assistant",
      dateRange: "October 2022–Present",
      location: "Toledo, OH",
      mentor: "Scott Pappada, Ph.D., P.I.",
      study: "Evolution of Wearable Biosensors in Clinical Medicine",
      activities: [
        "Describe the evolution of biosensors in clinical medicine",
        "Evaluate the change in capabilities in medical devices",
        "Provide feedback for the field to continue moving forward",
      ],
    },
    {
      id: 2,
      institution: "Iowa State University, Department of Mechanical Engineering",
      role: "Graduate Research Assistant",
      dateRange: "May 2021–May 2022",
      location: "Ames, IA",
      mentor: "Jonathan Claussen, Ph.D., P.I.",
      study: "On-Body Trials for Wearable Laser-Induced Graphene Biosensors",
      activities: [
        "Wrote IRB approved study",
        "Tested wearable sensors on-body",
        "Discussed integrated sensor array",
      ],
    },
    {
      id: 3,
      institution: "Iowa State University, Department of Mechanical Engineering",
      role: "Undergraduate Researcher",
      dateRange: "August 2018–May 2021",
      location: "Ames, IA",
      mentor: "Jonathan Claussen, Ph.D., P.I.",
      study: "Wearable Flexible Enzymatic Sensors using Flexible Graphene",
      activities: [
        "Created electrodes for use in biosensors",
        "Used CAD modeling to build microfluidic devices",
        "Produced wearable patches with graphics editor and laser engraver",
      ],
    },
    {
      id: 4,
      institution: "Iowa State Univ., Dept. of Biochemistry, Biophysics & Molecular Biology",
      role: "Undergraduate Researcher",
      dateRange: "January 2018–May 2018",
      location: "Ames, IA",
      mentor: "Dipa Sashital, Ph.D., P.I.",
      study: "Specificity of CRISPR/Cas9 Complex",
      activities: [
        "Performed gel electrophoresis",
        "Analyzed DNA library for CRISPR specificity",
      ],
    },
  ],
  publications: [
    {
      institution: "The University of Toledo – Research Assistant",
      dateRange: "August 2022–Present",
      items: [
        "Pappada S., Sathelly B., Schmieder J., ... Hippokratia 2024, 28(1): 1-10.",
        "Prologo-Richardson, P., Parernite, D., ... University of Toledo Journal of Medical Sciences, 2024.",
      ],
    },
    {
      institution: "Iowa State University – Research Assistant",
      dateRange: "May 2021–May 2022",
      items: [
        "Garland, N., Schmieder, J., ... ACS Applied Materials & Interfaces 2023.",
        "Schmieder, J., Garland, N., ... On-Body Trials for Wearable Laser-Induced Graphene Biosensors. (Thesis)",
      ],
    },
    {
      institution: "Iowa State University – Undergraduate Researcher",
      dateRange: "Jan 2018–May 2021",
      items: [
        "Garland, N., Schmieder, J., ... Wearable Flexible Enzymatic Sensors using Flexible Graphene. (Dissertation)",
      ],
    },
  ],
  bookChapters: [
    {
      institution: "University of Toledo – Research Assistant",
      dateRange: "Aug 2022–Present",
      items: [
        "Authors. Title."
      ],
    },
  ],
  otherMaterials: [
    {
      institution: "University of Toledo – Research Assistant",
      dateRange: "Aug 2022–Present",
      items: [
        "Authors. Title."
      ],
    },
  ],
  manuscriptsInPreparation: [
    {
      institution: "Various",
      dateRange: "Expected 2025",
      items: [
        "Schmieder, J., Pappada, S. (2024) Evolution of Decision-making Capabilities of Wearable Medical Devices."
      ],
    },
  ],
  abstracts: [
        {
      institution: "Various",
      dateRange: "None",
      items: [
        "Authors. Title."
      ],
    },
  ],
  presentations: [
    {
      event: "CTSC Research Discovery Day",
      title: "Revitalizing Medical Education: Comparative Exploration ...",
      institution: "University of Toledo",
      dateRange: "March 2025",
    },
    {
      event: "SimGHOSTS USA 2024 Conference",
      title: "Trailblazing Together: ...",
      institution: "University of Toledo",
      dateRange: "January 2024",
    },
    {
      event: "Psychiatry & Neurosciences Research Symposium",
      title: "Development of Predictive Models for Opioid Relapse ...",
      institution: "University of Toledo",
      dateRange: "January 2024",
    },
    {
      event: "Stupka Undergraduate Research Symposium",
      title: "Wearable Flexible Enzymatic Sensors ...",
      institution: "Iowa State University",
      dateRange: "March 2021",
    },
  ],
};

const seedResearch = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Research.deleteMany({});
    console.log('🗑️ Cleared research collection');

    await Research.create(researchData);
    console.log('✨ Seeded research data');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedResearch();

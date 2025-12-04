import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Leadership from '../../models/leadership.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

const leadershipData = [
  {
    id: 1,
    title: "MD/PhD Track Representative",
    organization: "Council of Biomedical Graduate Students",
    dateRange: "April 2025–Present",
    responsibilities: [
      "Communicate council events and articles with the MD/PhD students",
      "Represent the MD/PhD students in changes for graduate students",
      "Aid in event planning"
    ]
  },
  {
    id: 2,
    title: "District Challenge Master",
    organization: "Ohio Destination Imagination",
    dateRange: "December 2024–Present",
    responsibilities: [
      "Provided statistical analysis and data analytic advice to medical student researchers",
      "Aided in the writing of models for research projects",
      "Granted access to medical databases for research"
    ]
  },
  {
    id: 3,
    title: "Senior Executive Biostatistician",
    organization: "Biomedical Research Society",
    dateRange: "March 2024–Present",
    responsibilities: [
      "Provided statistical analysis and data analytic advice to medical student researchers",
      "Aided in the writing of models for research projects",
      "Granted access to medical databases for research"
    ]
  },
  {
    id: 4,
    title: "Team Lead",
    organization: "University of Toledo Publication Team",
    dateRange: "February 2024–Present",
    responsibilities: [
      "Advised medical students on writing and analyzing research papers",
      "Provided data analysis and revisions to manuscripts",
      "Aided students in generating research questions and submitting papers"
    ]
  },
  {
    id: 5,
    title: "President",
    organization: "American Physician Scientist Association",
    dateRange: "February 2023–February 2024",
    responsibilities: [
      "Founded a physician-scientist speaker series for medical students",
      "Collaborated to develop a mentorship program",
      "Aided in creating a fundraising account"
    ]
  },
  {
    id: 6,
    title: "President",
    organization: "Medical Innovation and Education Club",
    dateRange: "February 2023–February 2024",
    responsibilities: [
      "Worked with the Center for Creative Education to develop technology-based programs for medical students",
      "Collaborated to host a research symposium and hack-a-thon",
      "Described the value of medical technology to medical students"
    ]
  },
  {
    id: 7,
    title: "Pediatric Vice-Chair",
    organization: "Biomedical Research Society",
    dateRange: "January 2023–March 2024",
    responsibilities: [
      "Coordinated pediatric faculty research projects",
      "Connected faculty with students seeking research projects"
    ]
  },
  {
    id: 8,
    title: "First-Year Medical Student Representative",
    organization: "American Physician Scientist Association",
    dateRange: "October 2022–February 2023",
    responsibilities: [
      "Contributed towards club initiatives",
      "Provided input to the executive board from other first-year members"
    ]
  },
  {
    id: 9,
    title: "First-Year Medical Student Representative",
    organization: "Artificial Intelligence Club",
    dateRange: "October 2022–February 2023",
    responsibilities: [
      "Contributed towards club initiatives",
      "Provided input to the executive board from other first-year members"
    ]
  },
  {
    id: 10,
    title: "District Head Appraiser",
    organization: "Ohio Destination Imagination",
    dateRange: "September 2022–December 2024",
    responsibilities: [
      "Assessed the work of 2nd–12th graders on technical challenges",
      "Oversaw and coordinated scoring from multiple appraisers",
      "Met with and disclosed scores to team members"
    ]
  },
  {
    id: 11,
    title: "Drum Major",
    organization: "Cyclone Marching Band",
    dateRange: "November 2020–January 2022",
    responsibilities: [
      "Created a cohesive fan environment in collaboration with the press box team",
      "Set up and tore down rehearsal equipment efficiently",
      "Served as the public face of the band"
    ]
  },
  {
    id: 12,
    title: "Parliamentarian",
    organization: "Kappa Kappa Psi Band Service Fraternity",
    dateRange: "April 2020–April 2021",
    responsibilities: [
      "Articulated organizational change through legal language",
      "Oversaw parliamentary procedures during voting"
    ]
  },
  {
    id: 13,
    title: "Publicity Chair",
    organization: "Stupka Undergraduate Research Symposium Committee",
    dateRange: "March 2020–March 2021",
    responsibilities: [
      "Worked directly with digital artists to create posters and programs",
      "Communicated changes between committee and artist"
    ]
  },
  {
    id: 14,
    title: "Third Trumpet Section Captain",
    organization: "Cyclone Marching Band",
    dateRange: "January 2019–January 2020",
    responsibilities: [
      "Learned and memorized music ahead of general members",
      "Taught new charts to the trumpet section",
      "Developed an outstanding team environment with guides"
    ]
  },
  {
    id: 15,
    title: "Food Chair",
    organization: "Stupka Undergraduate Research Symposium Committee",
    dateRange: "March 2019–March 2020",
    responsibilities: [
      "Coordinated meals for the symposium",
      "Worked with treasurer and committee to keep budget"
    ]
  },
  {
    id: 16,
    title: "Director",
    organization: "Hockey Pep Band at Iowa State University",
    dateRange: "March 2018–March 2020",
    responsibilities: [
      "Organized over 80 pieces of stand music",
      "Worked with arena staff to improve fan and student experience",
      "Taught musical concepts for ensemble performance"
    ]
  },
  {
    id: 17,
    title: "State Challenge Master",
    organization: "Iowa Destination Imagination",
    dateRange: "April 2018–April 2019",
    responsibilities: [
      "Assessed creative technical solutions (grades 2–12)",
      "Oversaw and coordinated scoring",
      "Disclosed scores to teams"
    ]
  },
  {
    id: 18,
    title: "Alumni Relations Coordinator",
    organization: "Iowa Destination Imagination",
    dateRange: "April 2018–April 2019",
    responsibilities: [
      "Developed newsletter for alumni",
      "Started alumni network for connection"
    ]
  },
  {
    id: 19,
    title: "Marching Guide",
    organization: "Cyclone Marching Band",
    dateRange: "January 2018–January 2019",
    responsibilities: [
      "Taught first-year members marching techniques",
      "Aided members in learning drill",
      "Helped members memorize music"
    ]
  },
  {
    id: 20,
    title: "President",
    organization: "Sigma Tau Gamma Fraternity",
    dateRange: "September 2018–September 2019",
    responsibilities: [
      "Built organizational documentation for positions",
      "Maintained collaborative team environment"
    ]
  },
  {
    id: 21,
    title: "Standards Board Chair",
    organization: "Sigma Tau Gamma Fraternity",
    dateRange: "September 2017–September 2018",
    responsibilities: [
      "Developed professional standards for organization",
      "Oversaw resolution of member disputes"
    ]
  }
];

const seedLeadership = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Leadership.deleteMany({});
    console.log('Cleared leadership collection');

    await Leadership.insertMany(leadershipData);
    console.log(`Seeded ${leadershipData.length} leadership entries`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedLeadership();

import Professional from '../models/professional.js';
import Education from '../models/education.js';
import Skill from '../models/skills.js';
import Hobby from '../models/hobby.js';
import Honor from '../models/honors.js';
import Involvement from '../models/involvement.js';
import Leadership from '../models/leadership.js';
import Membership from '../models/membership.js';
import Mentorship from '../models/mentorship.js';
import Research from '../models/research.js';
import Teaching from '../models/teaching.js';
import Volunteering from '../models/volunteering.js';
import Work from '../models/work.js';

export async function getAllCvData() {
  const [
    professional,
    education,
    skills,
    hobbies,
    honors,
    involvements,
    leaderships,
    memberships,
    mentorships,
    research,
    teaching,
    volunteering,
    work
  ] = await Promise.all([
    Professional.find({}).sort({ order: 1 }),
    Education.find({}).sort({ order: 1 }),
    Skill.find({}).sort({ order: 1 }),
    Hobby.find({}).sort({ order: 1 }),
    Honor.find({}).sort({ order: 1 }),
    Involvement.find({}).sort({ order: 1 }),
    Leadership.find({}).sort({ order: 1 }),
    Membership.find({}).sort({ order: 1 }),
    Mentorship.find({}).sort({ order: 1 }),
    Research.find({}).sort({ order: 1 }),
    Teaching.find({}).sort({ order: 1 }),
    Volunteering.find({}).sort({ order: 1 }),
    Work.find({}).sort({ order: 1 })
  ]);

  return {
    professional,
    education,
    skills,
    hobbies,
    honors,
    involvements,
    leaderships,
    memberships,
    mentorships,
    research,
    teaching,
    volunteering,
    work
  };
}
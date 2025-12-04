import mongoose from 'mongoose';

const researchExperienceSchema = new mongoose.Schema({
  institution: { type: String, required: true },
  role: { type: String, required: true },
  dateRange: { type: String, required: true },
  location: String,
  mentor: String,
  study: String,
  activities: [String],
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const publicationSchema = new mongoose.Schema({
  institution: { type: String, required: true },
  dateRange: { type: String, required: true },
  items: [String],
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const presentationSchema = new mongoose.Schema({
  event: { type: String, required: true },
  title: { type: String, required: true },
  institution: String,
  dateRange: { type: String, required: true },
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const researchSchema = new mongoose.Schema({
  experiences: [researchExperienceSchema],
  publications: [publicationSchema],
  bookChapters: [publicationSchema],
  otherMaterials: [publicationSchema],
  manuscriptsInPreparation: [publicationSchema],
  abstracts: [publicationSchema],
  presentations: [presentationSchema],
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Research = mongoose.model('Research', researchSchema);
export default Research;

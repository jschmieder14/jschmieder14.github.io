import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema({
  institution: { type: String, required: true },
  degree: { type: String, required: true },
  expectedYear: { type: String },
  dateRange: { type: String, required: true },
  dissertation: { type: String },
  distinction: { type: String },
  details: [{ type: String }],
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Education = mongoose.model('Education', educationSchema);
export default Education;
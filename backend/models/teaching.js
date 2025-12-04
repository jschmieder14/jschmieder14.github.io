import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  role: { type: String, required: true },
  dateRange: { type: String, required: true },
  responsibilities: [String],
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const teachingSchema = new mongoose.Schema({
  institution: { type: String, required: true },
  dateRange: { type: String, required: true },
  courses: [courseSchema],
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Teaching = mongoose.model('Teaching', teachingSchema);
export default Teaching;
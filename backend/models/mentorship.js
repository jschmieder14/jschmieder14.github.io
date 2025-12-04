import mongoose from 'mongoose';

const mentorshipSchema = new mongoose.Schema({
  name: { type: String, required: true },
  degree: { type: String, required: true },
  dates: { type: String, required: true },
  status: { type: String, required: true },
  mentorContext: { type: String, required: true },
  awards: { type: String },
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Mentorship = mongoose.model('Mentorship', mentorshipSchema);
export default Mentorship;
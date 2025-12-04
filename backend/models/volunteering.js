import mongoose from 'mongoose';

const volunteeringSchema = new mongoose.Schema({
  role: { type: String, required: true },
  hours: { type: String, required: true },
  dateRange: { type: String, required: true },
  responsibilities: [{ type: String }],
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Volunteering = mongoose.model('Volunteering', volunteeringSchema);
export default Volunteering;

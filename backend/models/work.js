import mongoose from 'mongoose';

const grantSchema = new mongoose.Schema({
  title: { type: String, required: true },
  organization: { type: String, required: true },
  isPublic: { type: Boolean, default: true }
}, { _id: true });

const workSchema = new mongoose.Schema({
  employer: { type: String, required: true },
  role: { type: String, required: true },
  dateRange: { type: String, required: true },
  location: String,
  responsibilities: [String],
  grants: [grantSchema],
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Work = mongoose.model('Work', workSchema);
export default Work;

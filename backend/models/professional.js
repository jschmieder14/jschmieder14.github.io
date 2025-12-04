import mongoose from 'mongoose';

const professionalSchema = new mongoose.Schema({
  organization: { type: String, required: true },
  role: { type: String, required: true },
  dateRange: { type: String, required: true },
  responsibilities: [{
    text: { type: String, required: true }
  }],
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Professional = mongoose.model('Professional', professionalSchema);
export default Professional;
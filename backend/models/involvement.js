import mongoose from 'mongoose';

const involvementSchema = new mongoose.Schema({
  organization: { type: String, required: true },
  dateRange: { type: String, required: true },
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Involvement = mongoose.model('Involvement', involvementSchema);
export default Involvement;
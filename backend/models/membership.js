import mongoose from 'mongoose';

const membershipSchema = new mongoose.Schema({
  organization: { type: String, required: true },
  dateRange: { type: String, required: true },
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Membership = mongoose.model('Membership', membershipSchema);
export default Membership;


import mongoose from 'mongoose';

const hobbySchema = new mongoose.Schema({
  category: { type: String, required: true },
  interests: [{ type: String }],
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Hobby = mongoose.model('Hobby', hobbySchema);
export default Hobby;

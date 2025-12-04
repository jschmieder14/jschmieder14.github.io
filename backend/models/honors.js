import mongoose from 'mongoose';

const honorSchema = new mongoose.Schema({
  title: { type: String, required: true },
  year: { type: Number, required: true },
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Honor = mongoose.model('Honor', honorSchema);
export default Honor;
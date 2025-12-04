import mongoose from 'mongoose';

const leadershipSchema = new mongoose.Schema({
  title: { type: String, required: true },
  organization: { type: String, required: true },
  dateRange: { type: String, required: true },
  responsibilities: [
    {
      type: String,
      required: true
    }
  ],
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Leadership = mongoose.model('Leadership', leadershipSchema);

export default Leadership;

import Mentorship from '../models/mentorship.js';

export const getMentorships = async (req, res) => {
  try {
    const mentorships = await Mentorship.find().sort({ createdAt: -1 });
    res.json(mentorships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMentorshipById = async (req, res) => {
  try {
    const mentorship = await Mentorship.findById(req.params.id);
    if (!mentorship) {
      return res.status(404).json({ message: 'Mentorship not found' });
    }
    res.json(mentorship);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createMentorship = async (req, res) => {
  try {
    const mentorship = new Mentorship(req.body);
    const savedMentorship = await mentorship.save();
    res.status(201).json(savedMentorship);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateMentorship = async (req, res) => {
  try {
    const updatedMentorship = await Mentorship.findByIdAndUpdate(req.params.id, req.body, { 
      new: true, 
      runValidators: true 
    });
    if (!updatedMentorship) {
      return res.status(404).json({ message: 'Mentorship not found' });
    }
    res.json(updatedMentorship);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteMentorship = async (req, res) => {
  try {
    const deletedMentorship = await Mentorship.findByIdAndDelete(req.params.id);
    if (!deletedMentorship) {
      return res.status(404).json({ message: 'Mentorship not found' });
    }
    res.json({ message: 'Mentorship deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

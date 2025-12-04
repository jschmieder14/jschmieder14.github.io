import Volunteering from '../models/volunteering.js';

export const getVolunteerings = async (req, res) => {
  try {
    const volunteerings = await Volunteering.find().sort({ createdAt: -1 });
    res.json(volunteerings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getVolunteeringById = async (req, res) => {
  try {
    const volunteering = await Volunteering.findById(req.params.id);
    if (!volunteering) {
      return res.status(404).json({ message: 'Volunteering entry not found' });
    }
    res.json(volunteering);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createVolunteering = async (req, res) => {
  try {
    const volunteering = new Volunteering(req.body);
    const savedVolunteering = await volunteering.save();
    res.status(201).json(savedVolunteering);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateVolunteering = async (req, res) => {
  try {
    const updatedVolunteering = await Volunteering.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updatedVolunteering) {
      return res.status(404).json({ message: 'Volunteering entry not found' });
    }
    res.json(updatedVolunteering);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteVolunteering = async (req, res) => {
  try {
    const deletedVolunteering = await Volunteering.findByIdAndDelete(req.params.id);
    if (!deletedVolunteering) {
      return res.status(404).json({ message: 'Volunteering entry not found' });
    }
    res.json({ message: 'Volunteering entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

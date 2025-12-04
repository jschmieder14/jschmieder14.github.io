import Leadership from '../models/leadership.js';

export const getLeaderships = async (req, res) => {
  try {
    const leaderships = await Leadership.find().sort({ createdAt: -1 });
    res.json(leaderships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLeadershipById = async (req, res) => {
  try {
    const leadership = await Leadership.findById(req.params.id);
    if (!leadership) {
      return res.status(404).json({ message: 'Leadership experience not found' });
    }
    res.json(leadership);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createLeadership = async (req, res) => {
  try {
    const leadership = new Leadership(req.body);
    const savedLeadership = await leadership.save();
    res.status(201).json(savedLeadership);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateLeadership = async (req, res) => {
  try {
    const updatedLeadership = await Leadership.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedLeadership) {
      return res.status(404).json({ message: 'Leadership experience not found' });
    }
    res.json(updatedLeadership);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteLeadership = async (req, res) => {
  try {
    const deletedLeadership = await Leadership.findByIdAndDelete(req.params.id);
    if (!deletedLeadership) {
      return res.status(404).json({ message: 'Leadership experience not found' });
    }
    res.json({ message: 'Leadership experience deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

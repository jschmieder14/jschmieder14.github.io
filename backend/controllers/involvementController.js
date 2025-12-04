import Involvement from '../models/involvement.js';

export const getInvolvements = async (req, res) => {
  try {
    const involvements = await Involvement.find().sort({ createdAt: -1 });
    res.json(involvements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getInvolvementById = async (req, res) => {
  try {
    const involvement = await Involvement.findById(req.params.id);
    if (!involvement) {
      return res.status(404).json({ message: 'Involvement not found' });
    }
    res.json(involvement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createInvolvement = async (req, res) => {
  try {
    const involvement = new Involvement(req.body);
    const savedInvolvement = await involvement.save();
    res.status(201).json(savedInvolvement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateInvolvement = async (req, res) => {
  try {
    const updatedInvolvement = await Involvement.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updatedInvolvement) {
      return res.status(404).json({ message: 'Involvement not found' });
    }
    res.json(updatedInvolvement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteInvolvement = async (req, res) => {
  try {
    const deletedInvolvement = await Involvement.findByIdAndDelete(req.params.id);
    if (!deletedInvolvement) {
      return res.status(404).json({ message: 'Involvement not found' });
    }
    res.json({ message: 'Involvement deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

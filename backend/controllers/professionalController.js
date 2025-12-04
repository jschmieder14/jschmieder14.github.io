import Professional from '../models/professional.js';

export const getProfessionals = async (req, res) => {
  try {
    const professionals = await Professional.find().sort({ createdAt: -1 });
    res.json(professionals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProfessionalById = async (req, res) => {
  try {
    const { id } = req.params;
    const professional = await Professional.findById(id);
    if (!professional) {
      return res.status(404).json({ message: 'Professional entry not found' });
    }
    res.json(professional);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProfessional = async (req, res) => {
  try {
    const professional = new Professional(req.body);
    const savedProfessional = await professional.save();
    res.status(201).json(savedProfessional);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateProfessional = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProfessional = await Professional.findByIdAndUpdate(
      id, 
      req.body, 
      { new: true, runValidators: true }
    );
    if (!updatedProfessional) {
      return res.status(404).json({ message: 'Professional entry not found' });
    }
    res.json(updatedProfessional);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteProfessional = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProfessional = await Professional.findByIdAndDelete(id);
    if (!deletedProfessional) {
      return res.status(404).json({ message: 'Professional entry not found' });
    }
    res.json({ message: 'Professional entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

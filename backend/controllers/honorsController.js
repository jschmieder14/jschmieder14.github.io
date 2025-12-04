import Honor from '../models/honors.js';

export const getHonors = async (req, res) => {
  try {
    const honors = await Honor.find().sort({ year: -1 });
    res.json(honors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getHonorById = async (req, res) => {
  try {
    const honor = await Honor.findById(req.params.id);
    if (!honor) {
      return res.status(404).json({ message: 'Honor not found' });
    }
    res.json(honor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createHonor = async (req, res) => {
  try {
    const honor = new Honor(req.body);
    const savedHonor = await honor.save();
    res.status(201).json(savedHonor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateHonor = async (req, res) => {
  try {
    const updatedHonor = await Honor.findByIdAndUpdate(req.params.id, req.body, { 
      new: true, 
      runValidators: true 
    });
    if (!updatedHonor) {
      return res.status(404).json({ message: 'Honor not found' });
    }
    res.json(updatedHonor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteHonor = async (req, res) => {
  try {
    const deletedHonor = await Honor.findByIdAndDelete(req.params.id);
    if (!deletedHonor) {
      return res.status(404).json({ message: 'Honor not found' });
    }
    res.json({ message: 'Honor deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

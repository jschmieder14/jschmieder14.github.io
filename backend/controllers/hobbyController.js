import Hobby from '../models/hobby.js';

export const getHobbies = async (req, res) => {
  try {
    const hobbies = await Hobby.find().sort({ createdAt: -1 });
    res.json(hobbies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getHobbyById = async (req, res) => {
  try {
    const hobby = await Hobby.findById(req.params.id);
    if (!hobby) {
      return res.status(404).json({ message: 'Hobby category not found' });
    }
    res.json(hobby);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createHobby = async (req, res) => {
  try {
    const hobby = new Hobby(req.body);
    const savedHobby = await hobby.save();
    res.status(201).json(savedHobby);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateHobby = async (req, res) => {
  try {
    const updatedHobby = await Hobby.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updatedHobby) {
      return res.status(404).json({ message: 'Hobby category not found' });
    }
    res.json(updatedHobby);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteHobby = async (req, res) => {
  try {
    const deletedHobby = await Hobby.findByIdAndDelete(req.params.id);
    if (!deletedHobby) {
      return res.status(404).json({ message: 'Hobby category not found' });
    }
    res.json({ message: 'Hobby category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

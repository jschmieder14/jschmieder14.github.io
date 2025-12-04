import Membership from '../models/membership.js';

export const getMemberships = async (req, res) => {
  try {
    const memberships = await Membership.find().sort({ createdAt: -1 });
    res.json(memberships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMembershipById = async (req, res) => {
  try {
    const membership = await Membership.findById(req.params.id);
    if (!membership) {
      return res.status(404).json({ message: 'Membership not found' });
    }
    res.json(membership);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createMembership = async (req, res) => {
  try {
    const membership = new Membership(req.body);
    const savedMembership = await membership.save();
    res.status(201).json(savedMembership);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateMembership = async (req, res) => {
  try {
    const updatedMembership = await Membership.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updatedMembership) {
      return res.status(404).json({ message: 'Membership not found' });
    }
    res.json(updatedMembership);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteMembership = async (req, res) => {
  try {
    const deletedMembership = await Membership.findByIdAndDelete(req.params.id);
    if (!deletedMembership) {
      return res.status(404).json({ message: 'Membership not found' });
    }
    res.json({ message: 'Membership deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

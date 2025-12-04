import Work from '../models/work.js';

export const getWorks = async (req, res) => {
  try {
    const works = await Work.find().sort({ createdAt: -1 });
    res.json(works);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getWorkById = async (req, res) => {
  try {
    const work = await Work.findById(req.params.id);
    if (!work) {
      return res.status(404).json({ message: 'Work experience not found' });
    }
    res.json(work);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createWork = async (req, res) => {
  try {
    const work = new Work(req.body);
    const savedWork = await work.save();
    res.status(201).json(savedWork);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateWork = async (req, res) => {
  try {
    const updatedWork = await Work.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updatedWork) {
      return res.status(404).json({ message: 'Work experience not found' });
    }
    res.json(updatedWork);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteWork = async (req, res) => {
  try {
    const deletedWork = await Work.findByIdAndDelete(req.params.id);
    if (!deletedWork) {
      return res.status(404).json({ message: 'Work experience not found' });
    }
    res.json({ message: 'Work experience deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addGrant = async (req, res) => {
  try {
    const work = await Work.findByIdAndUpdate(
      req.params.id,
      { $push: { grants: req.body } },
      { new: true, runValidators: true }
    );
    if (!work) return res.status(404).json({ message: "Work experience not found" });
    res.json(work);
  } catch (e) { res.status(400).json({ message: e.message }); }
};

export const deleteGrant = async (req, res) => {
  try {
    const work = await Work.findByIdAndUpdate(
      req.params.workId,
      { $pull: { grants: { _id: req.params.grantId } } },
      { new: true }
    );
    if (!work) return res.status(404).json({ message: "Work/grant not found" });
    res.json(work);
  } catch (e) { res.status(400).json({ message: e.message }); }
};

export const toggleGrantVisibility = async (req, res) => {
  try {
    const { workId, grantId } = req.params;
    const { isPublic } = req.body;
    const work = await Work.findOneAndUpdate(
      { _id: workId, "grants._id": grantId },
      { $set: { "grants.$.isPublic": isPublic } },
      { new: true }
    );
    if (!work) return res.status(404).json({ message: "Work/grant not found" });
    res.json(work);
  } catch (e) { res.status(400).json({ message: e.message }); }
};
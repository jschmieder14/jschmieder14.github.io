import Research from '../models/research.js';

export const getResearch = async (req, res) => {
  try {
    const research = await Research.findOne().sort({ createdAt: -1 });
    if (!research) {
      return res.json({
        experiences: [],
        publications: [],
        bookChapters: [],
        otherMaterials: [],
        manuscriptsInPreparation: [],
        abstracts: [],
        presentations: []
      });
    }
    res.json(research);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createResearch = async (req, res) => {
  try {
    const research = new Research(req.body);
    const savedResearch = await research.save();
    res.status(201).json(savedResearch);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateResearch = async (req, res) => {
  try {
    const updatedResearch = await Research.findOneAndUpdate(
      {},
      req.body,
      { new: true, upsert: true, runValidators: true }
    );
    res.json(updatedResearch);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteSubdocument = async (req, res) => {
  const { arrayName, id } = req.params;  // e.g., 'experiences', '123abc'
  const validArrays = ['experiences', 'publications', 'bookChapters', 'otherMaterials', 'manuscriptsInPreparation', 'abstracts', 'presentations'];
  if (!validArrays.includes(arrayName)) {
    return res.status(400).json({ message: 'Invalid array name' });
  }
  try {
    const updated = await Research.findOneAndUpdate(
      {},
      { $pull: { [arrayName]: { _id: id } } },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Research data not found or item not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generic add helper
const addToArray = async (arrayName, req, res) => {
  try {
    const update = { $push: { [arrayName]: req.body } };
    const updated = await Research.findOneAndUpdate(
      {},
      update,
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Generic toggle visibility helper
const toggleVisibility = async (arrayName, req, res) => {
  const { id } = req.params;
  const { isPublic } = req.body;
  try {
    const updated = await Research.findOneAndUpdate(
      { [`${arrayName}._id`]: id },
      { $set: { [`${arrayName}.$.isPublic`]: !isPublic } },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Experiences
export const addExperience = (req, res) => addToArray('experiences', req, res);
export const deleteExperience = (req, res) => deleteSubdocument({ ...req, params: { ...req.params, arrayName: 'experiences' } }, res);
export const toggleExperienceVisibility = (req, res) => toggleVisibility('experiences', req, res);

// Publications
export const addPublication = (req, res) => addToArray('publications', req, res);
export const deletePublication = (req, res) => deleteSubdocument({ ...req, params: { ...req.params, arrayName: 'publications' } }, res);
export const togglePublicationVisibility = (req, res) => toggleVisibility('publications', req, res);

// Book Chapters
export const addBookChapter = (req, res) => addToArray('bookChapters', req, res);
export const deleteBookChapter = (req, res) => deleteSubdocument({ ...req, params: { ...req.params, arrayName: 'bookChapters' } }, res);
export const toggleBookChapterVisibility = (req, res) => toggleVisibility('bookChapters', req, res);

// Other Materials
export const addOtherMaterial = (req, res) => addToArray('otherMaterials', req, res);
export const deleteOtherMaterial = (req, res) => deleteSubdocument({ ...req, params: { ...req.params, arrayName: 'otherMaterials' } }, res);
export const toggleOtherMaterialVisibility = (req, res) => toggleVisibility('otherMaterials', req, res);

// Manuscripts in Preparation
export const addManuscript = (req, res) => addToArray('manuscriptsInPreparation', req, res);
export const deleteManuscript = (req, res) => deleteSubdocument({ ...req, params: { ...req.params, arrayName: 'manuscriptsInPreparation' } }, res);
export const toggleManuscriptVisibility = (req, res) => toggleVisibility('manuscriptsInPreparation', req, res);

// Abstracts
export const addAbstract = (req, res) => addToArray('abstracts', req, res);
export const deleteAbstract = (req, res) => deleteSubdocument({ ...req, params: { ...req.params, arrayName: 'abstracts' } }, res);
export const toggleAbstractVisibility = (req, res) => toggleVisibility('abstracts', req, res);

// Presentations
export const addPresentation = (req, res) => addToArray('presentations', req, res);
export const deletePresentation = (req, res) => deleteSubdocument({ ...req, params: { ...req.params, arrayName: 'presentations' } }, res);
export const togglePresentationVisibility = (req, res) => toggleVisibility('presentations', req, res);
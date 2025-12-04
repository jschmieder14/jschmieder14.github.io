import Teaching from '../models/teaching.js';

export const getTeachings = async (req, res) => {
  try {
    const teachings = await Teaching.find().sort({ createdAt: -1 });
    res.json(teachings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTeachingById = async (req, res) => {
  try {
    const teaching = await Teaching.findById(req.params.id);
    if (!teaching) {
      return res.status(404).json({ message: 'Teaching experience not found' });
    }
    res.json(teaching);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createTeaching = async (req, res) => {
  try {
    const teaching = new Teaching(req.body);
    const savedTeaching = await teaching.save();
    res.status(201).json(savedTeaching);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateTeaching = async (req, res) => {
  try {
    const updatedTeaching = await Teaching.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updatedTeaching) {
      return res.status(404).json({ message: 'Teaching experience not found' });
    }
    res.json(updatedTeaching);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteTeaching = async (req, res) => {
  try {
    const deletedTeaching = await Teaching.findByIdAndDelete(req.params.id);
    if (!deletedTeaching) {
      return res.status(404).json({ message: 'Teaching experience not found' });
    }
    res.json({ message: 'Teaching experience deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add course to specific institution
export const addCourse = async (req, res) => {
  try {
    const { title, role, dateRange, responsibilities } = req.body;
    const teaching = await Teaching.findById(req.params.id);
    if (!teaching) return res.status(404).json({ message: 'Teaching not found' });
    
    teaching.courses.push({ title, role, dateRange, responsibilities });
    await teaching.save();
    res.json(teaching);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete specific course
export const deleteCourse = async (req, res) => {
  try {
    const teaching = await Teaching.findById(req.params.teachingId);
    if (!teaching) return res.status(404).json({ message: 'Teaching not found' });
    
    teaching.courses.id(req.params.courseId).remove();
    await teaching.save();
    res.json(teaching);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Toggle individual course visibility
export const toggleCourseVisibility = async (req, res) => {
  try {
    const { teachingId, courseId } = req.params;
    const { isPublic } = req.body;
    
    const teaching = await Teaching.findById(teachingId);
    if (!teaching) {
      return res.status(404).json({ message: 'Teaching not found' });
    }
    
    const course = teaching.courses.id(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    
    course.isPublic = isPublic;
    await teaching.save();
    
    res.json(teaching);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
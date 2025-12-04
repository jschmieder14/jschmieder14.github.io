import jwt from 'jsonwebtoken';
import User from '../models/user.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '24h' });
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user._id);
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createFirstAdmin = async (req, res) => {
  try {
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin already exists' });
    }
    
    const { name, email, password } = req.body; // From request body
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields required' });
    }
    
    const admin = new User({ name, email, passwordHash: password, role: 'admin' });
    await admin.save();
    res.status(201).json({ message: 'First admin created successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

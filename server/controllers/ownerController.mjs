import Owner from '../models/Owner.mjs';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const ownerLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const existingOwners = await Owner.find();

    if (existingOwners.length === 0) {
      // First time: create owner
      const hashedPassword = await bcrypt.hash(password, 10);
      const newOwner = new Owner({ email, password: hashedPassword });
      await newOwner.save();

      const token = jwt.sign({ id: newOwner._id }, process.env.JWT_SECRET || 'ownersecret', {
        expiresIn: '1h',
      });

      return res.status(201).json({
        message: '✅ First-time login successful (Admin Created)',
        token,
        owner: { email: newOwner.email },
      });
    }

    const owner = existingOwners[0]; // Only allow 1 admin
    if (owner.email !== email) {
      return res.status(403).json({ message: '❌ Only one owner allowed. Invalid email.' });
    }

    const isMatch = await bcrypt.compare(password, owner.password);
    if (!isMatch) {
      return res.status(401).json({ message: '❌ Invalid password' });
    }

    const token = jwt.sign({ id: owner._id }, process.env.JWT_SECRET || 'ownersecret', {
      expiresIn: '1h',
    });

    return res.status(200).json({
      message: '✅ Login successful',
      token,
      owner: { email: owner.email },
    });

  } catch (error) {
    return res.status(500).json({ message: '❌ Server error', error: error.message });
  }
};
export const getOwnerProfile = async (req, res) => {
  try {
    const owner = await Owner.findById(req.ownerId).select('-password');
    if (!owner) return res.status(404).json({ message: '❌ Owner not found' });
    res.status(200).json(owner);
  } catch (err) {
    res.status(500).json({ message: '❌ Server Error', error: err.message });
  }
};

export const updateOwnerProfile = async (req, res) => {
  const { email, password } = req.body;

  try {
    const owner = await Owner.findById(req.ownerId);
    if (!owner) return res.status(404).json({ message: '❌ Owner not found' });

    owner.email = email || owner.email;
    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      owner.password = hashed;
    }

    await owner.save();
    res.status(200).json({ message: '✅ Profile updated successfully' });
  } catch (err) {
    res.status(500).json({ message: '❌ Server Error', error: err.message });
  }
};


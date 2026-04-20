import jwt from 'jsonwebtoken';

export default function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) return res.status(401).json({ message: '❌ Access Denied. No token provided.' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'ownersecret');
    req.ownerId = decoded.id;
    next();
  } catch (err) {
    res.status(400).json({ message: '❌ Invalid Token' });
  }
}

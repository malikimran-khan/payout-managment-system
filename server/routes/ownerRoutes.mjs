// routes/ownerRoutes.js
import express from 'express';
import { ownerLogin , getOwnerProfile , updateOwnerProfile} from '../controllers/ownerController.mjs';
import verifyToken from '../middleware/authMiddleware.mjs';

const router = express.Router();

router.post('/login', ownerLogin);
router.get('/profile', verifyToken, getOwnerProfile);
router.put('/profile', verifyToken, updateOwnerProfile);

export default router;

// routes/announcementRoutes.js
import express from 'express';
import { createAnnouncement, getAllAnnouncements } from '../controllers/announcementController.mjs';

const router = express.Router();

router.post('/create', createAnnouncement); // Admin
router.get('/all', getAllAnnouncements);    // Everyone

export default router;

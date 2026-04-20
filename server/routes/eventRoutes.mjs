import express from 'express';
import { addEvent, getAllEvents } from '../controllers/eventController.mjs';

const router = express.Router();

router.post('/add', addEvent);
router.get('/all', getAllEvents);

export default router;
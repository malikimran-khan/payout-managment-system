import express from 'express';
import { markAttendance , getAllAttendance , checkAttendance } from '../controllers/attendanceController.mjs';

const router = express.Router();

router.post('/mark', markAttendance);
router.get('/all', getAllAttendance); // GET /api/v4/attendance/all
router.get('/ping', checkAttendance);


export default router;

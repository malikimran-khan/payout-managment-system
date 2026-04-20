import express from 'express';
import { registerEmployee, loginEmployee , getEmployeeById , verifyOtp , getAllEmployees , getUnverifiedEmployees , verifyEmployee , deleteEmployee} from '../controllers/employeeController.mjs';

const router = express.Router();

router.post('/signup', registerEmployee);
router.post('/login', loginEmployee);
router.get('/profile/:id', getEmployeeById);
router.post('/verify-otp', verifyOtp);           // ✅ OTP Verification endpoint

router.get('/all', getAllEmployees); // 👈 API to fetch all employees
router.get('/unverified', getUnverifiedEmployees); // Admin: list
router.put('/verify/:id', verifyEmployee);  
router.delete('/delete/:id', deleteEmployee);

export default router;

import express from "express";
import cors from "cors";
import { publicIpv4 } from "public-ip";
import dotenv from "dotenv";
import connectDB from "./conn/db.mjs"; // ✅ Fixed extension
import employeeRoutes from "./routes/employeeRoutes.mjs"; // ✅ Also keep this correct
import attendanceRoutes from "./routes/attendanceRoutes.mjs";
import announcementRoutes from "./routes/announcementRoutes.mjs";
import eventRoutes from "./routes/eventRoutes.mjs";
import ownerRoutes from './routes/ownerRoutes.mjs';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000; // ✅ Use port from .env or fallback to 5000
try {
  await connectDB();
    app.use(cors({
  origin: '*', // Allow all origins
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));
  app.use(express.json());

  // Default route
  app.get('/', (req, res) => {
    res.send('👋 Hi, attendance raiway server is working for attendence! 4');
  });
  app.use("/api/employee", employeeRoutes);
  app.use("/api/attendance", attendanceRoutes);
  app.use("/api/announcements", announcementRoutes);
  app.use("/api/events", eventRoutes);
  app.use('/api/owner', ownerRoutes);
 app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running on http://0.0.0.0:${PORT}`);
});
} catch (err) {
  console.error("❌ Failed to start server:", err.message);
  process.exit(1);
}

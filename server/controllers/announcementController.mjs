

import Announcement from '../models/Announcement.mjs';
import Employee from '../models/employeeModel.mjs';
import nodemailer from 'nodemailer';

export const createAnnouncement = async (req, res) => {
  try {
    const { description } = req.body;

    if (!description) {
      return res.status(400).json({ message: 'Description is required' });
    }

    // 1. Save the announcement
    const newAnnouncement = new Announcement({ description });
    await newAnnouncement.save();

    // 2. Find all employees verified by admin (no need to check OTP)
    const verifiedEmployees = await Employee.find({ verified: true });

    // 3. Set up email transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // 4. Send the announcement email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: verifiedEmployees.map(emp => emp.email),
      subject: '📢 New Announcement from BroshTech',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #1e3a8a;">🗞️ Announcement</h2>
          <p style="font-size: 16px; color: #333;">${description}</p>
          <br />
          <p style="font-size: 14px; color: #28a745;">🌐 BroshTech HR Team</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);

    res.status(201).json({
      message: '✅ Announcement created and email sent to all verified employees',
      data: newAnnouncement
    });

  } catch (error) {
    console.error('Announcement Error:', error);
    res.status(500).json({ message: '❌ Server Error', error: error.message });
  }
};


// Get all announcements
export const getAllAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ createdAt: -1 });
    res.status(200).json(announcements);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

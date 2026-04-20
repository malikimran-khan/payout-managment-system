import Event from '../models/eventModel.mjs';
import Employee from '../models/employeeModel.mjs';
import nodemailer from 'nodemailer';

export const addEvent = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and Description are required' });
    }

    // 1. Save the event to DB
    const event = await Event.create({ title, description });

    // 2. Get only admin-verified employees (not OTP-verified)
    const verifiedEmployees = await Employee.find({ verified: true });

    // 3. Setup Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // 4. Create email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: verifiedEmployees.map(emp => emp.email), // all verified employee emails
      subject: `📢 New Event from BroshTech`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #1e3a8a; font-size: 22px;">📣 ${title}</h2>
          <p style="font-size: 16px; color: #333;">${description}</p>
          <br />
          <p style="font-size: 15px; color: #28a745;">
            ☁️ Sent by <strong>BroshTech Events Team</strong>
          </p>
        </div>
      `
    };

    // 5. Send mail
    await transporter.sendMail(mailOptions);

    // 6. Response
    res.status(201).json({
      message: '✅ Event added and emails sent to verified employees',
      event
    });

  } catch (error) {
    console.error('❌ Event creation error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};



export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

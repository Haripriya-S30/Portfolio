const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from same folder as server.js
app.use(express.static(__dirname));

// Route for home
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Route: Contact Form (POST)
app.post('/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  // Server-side validation
  if (!name || name.trim().length < 2)
    return res.status(400).json({ error: 'Name must be at least 2 characters.' });

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRe.test(email))
    return res.status(400).json({ error: 'A valid email is required.' });

  const validSubjects = ['Job Opportunity', 'Internship', 'Project Collaboration', 'General Inquiry'];
  if (!subject || !validSubjects.includes(subject))
    return res.status(400).json({ error: 'Please select a valid subject.' });

  if (!message || message.trim().length < 10 || message.length > 500)
    return res.status(400).json({ error: 'Message must be between 10 and 500 characters.' });

  // Log submission (replace with Nodemailer in production)
  console.log('\n📬 New Contact Form Submission');
  console.log('--------------------------------');
  console.log(`Name    : ${name.trim()}`);
  console.log(`Email   : ${email.trim()}`);
  console.log(`Subject : ${subject}`);
  console.log(`Message : ${message.trim()}`);
  console.log('--------------------------------\n');

  res.status(200).json({
    success: true,
    message: `Thanks ${name.trim()}! Your message has been received. I'll get back to you soon. 🎉`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Portfolio running at http://localhost:${PORT}`);
});
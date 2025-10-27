import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

// Handle contact form POST requests
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation (additional validation recommended)
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  // Here you can process/store/send the message, e.g., send email or save to database
  console.log('Contact form submission:', { name, email, message });

  // For example, respond with success
  res.json({ message: "Your message was received successfully." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
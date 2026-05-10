const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ Connection Error:', err));

// --- MODELS ---

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  students: { type: Number, default: 0 },
  instructor: { type: String, default: 'EduSphere Expert' },
  image: { type: String, default: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085' }
});

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  enrolledCourses: [{ type: String }], // Updated to array for multiple enrollments
  status: { type: String, default: 'Active' },
  joinDate: { type: String, default: () => new Date().toLocaleDateString() }
});

const summarySchema = new mongoose.Schema({
  courseTitle: { type: String, required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  date: { type: String, default: () => new Date().toLocaleDateString() }
});

const Course = mongoose.model('Course', courseSchema);
const Student = mongoose.model('Student', studentSchema);
const Summary = mongoose.model('Summary', summarySchema);

// --- ROUTES ---

// Courses
app.get('/api/courses', async (req, res) => { res.json(await Course.find()); });
app.get('/api/courses/:id', async (req, res) => { res.json(await Course.findById(req.params.id)); });
app.post('/api/courses', async (req, res) => { res.json(await new Course(req.body).save()); });
app.put('/api/courses/:id', async (req, res) => { res.json(await Course.findByIdAndUpdate(req.params.id, req.body, {new: true})); });
app.delete('/api/courses/:id', async (req, res) => { await Course.findByIdAndDelete(req.params.id); res.json({ success: true }); });

// Enrollment Logic
app.post('/api/enroll', async (req, res) => {
  const { email, name, courseTitle } = req.body;
  try {
    let student = await Student.findOne({ email });
    if (student) {
      if (!student.enrolledCourses.includes(courseTitle)) {
        student.enrolledCourses.push(courseTitle);
        await student.save();
      }
    } else {
      student = new Student({
        name,
        email,
        enrolledCourses: [courseTitle]
      });
      await student.save();
    }
    res.json({ success: true, student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Students
app.get('/api/students', async (req, res) => { res.json(await Student.find()); });
app.get('/api/students/:email', async (req, res) => { res.json(await Student.findOne({ email: req.params.email })); });
app.post('/api/students', async (req, res) => { res.json(await new Student(req.body).save()); });
app.put('/api/students/:id', async (req, res) => { res.json(await Student.findByIdAndUpdate(req.params.id, req.body, {new: true})); });
app.delete('/api/students/:id', async (req, res) => { await Student.findByIdAndDelete(req.params.id); res.json({ success: true }); });

// Summaries (Multi-course fetch)
app.post('/api/summaries/batch', async (req, res) => {
  const { courseTitles } = req.body; // Array of titles
  try {
    const materials = await Summary.find({ courseTitle: { $in: courseTitles } });
    res.json(materials);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/summaries', async (req, res) => { res.json(await new Summary(req.body).save()); });
app.get('/api/summaries', async (req, res) => { res.json(await Summary.find()); });
app.put('/api/summaries/:id', async (req, res) => { res.json(await Summary.findByIdAndUpdate(req.params.id, req.body, {new: true})); });
app.delete('/api/summaries/:id', async (req, res) => { await Summary.findByIdAndDelete(req.params.id); res.json({ m: 'd' }); });

app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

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

// --- SEED DATABASE ---
async function seedDatabase() {
  try {
    const themedCourseExists = await Course.findOne({ image: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&q=80&w=800' });
    if (!themedCourseExists) {
      console.log('🌱 Clearing old courses and seeding default courses...');
      await Course.deleteMany({});
      const defaultCourses = [
        {
          title: 'Principles of Islamic Jurisprudence (Usul al-Fiqh)',
          category: 'Islamic Law',
          price: 199,
          description: 'Learn the fundamentals of Usul al-Fiqh, history of Islamic legal schools, and derivation of rulings.',
          students: 12000,
          instructor: 'Dr. Tariq Mahmood',
          image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=800'
        },
        {
          title: 'History of the Quran and Hadith Sciences',
          category: 'Quran & Hadith',
          price: 249,
          description: 'Study the preservation, compilation, and classification of the Holy Quran and Hadith collections.',
          students: 5000,
          instructor: 'Zayd Rahman',
          image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&q=80&w=800'
        },
        {
          title: 'Prophetic Biography (Seerah) and Character Development',
          category: 'Islamic Studies',
          price: 179,
          description: 'Examine the life of Prophet Muhammad (PBUH) to build strong moral character and ethical leadership.',
          students: 3000,
          instructor: 'Sheikh Yasir Qadhi',
          image: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&q=80&w=800'
        }
      ];
      await Course.insertMany(defaultCourses);
      console.log('✅ Courses seeded.');
    }

    const themedStudentExists = await Student.findOne({ name: 'Yusuf Al-Hasan' });
    if (!themedStudentExists) {
      console.log('🌱 Clearing old students and seeding default students...');
      await Student.deleteMany({});
      const defaultStudents = [
        {
          name: 'Yusuf Al-Hasan',
          email: 'yusuf.alhasan@example.com',
          enrolledCourses: ['Principles of Islamic Jurisprudence (Usul al-Fiqh)', 'History of the Quran and Hadith Sciences'],
          status: 'Active'
        },
        {
          name: 'Fatima Al-Zahra',
          email: 'fatima.alzahra@example.com',
          enrolledCourses: ['Prophetic Biography (Seerah) and Character Development'],
          status: 'Active'
        }
      ];
      await Student.insertMany(defaultStudents);
      console.log('✅ Students seeded.');
    }

    const themedSummaryExists = await Summary.findOne({ courseTitle: 'Principles of Islamic Jurisprudence (Usul al-Fiqh)' });
    if (!themedSummaryExists) {
      console.log('🌱 Clearing old summaries and seeding default summaries...');
      await Summary.deleteMany({});
      const defaultSummaries = [
        {
          courseTitle: 'Principles of Islamic Jurisprudence (Usul al-Fiqh)',
          title: 'Week 1 Recap: Introduction to Usul al-Fiqh & Primary Sources',
          content: 'In this session we discussed the definition of Usul al-Fiqh, its history, and the primary sources of Islamic law, focusing on the Quran and Sunnah as core foundations for legal derivation.'
        },
        {
          courseTitle: 'History of the Quran and Hadith Sciences',
          title: 'Week 1 Recap: Compilation of the Quran & Classification of Hadith',
          content: 'This week we analyzed the historical stages of the Quran\'s compilation and the rigorous methods used by early scholars to classify Hadith into Sahih, Hasan, and Da\'if.'
        }
      ];
      await Summary.insertMany(defaultSummaries);
      console.log('✅ Summaries seeded.');
    }
  } catch (err) {
    console.error('❌ Error seeding database:', err);
  }
}

// --- DATABASE CONNECTION ---
async function connectDB() {
  let connected = false;
  const configuredUri = process.env.MONGODB_URI;

  if (configuredUri) {
    try {
      console.log('Connecting to configured MongoDB...');
      await mongoose.connect(configuredUri, { serverSelectionTimeoutMS: 5000 });
      console.log('✅ MongoDB Connected to Configured Database');
      connected = true;
    } catch (err) {
      console.error('⚠️ Failed to connect to configured MongoDB:', err.message);
    }
  }

  if (!connected) {
    try {
      console.log('Initializing local In-Memory MongoDB Server...');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      const inMemoryUri = mongoServer.getUri();
      console.log(`🚀 In-memory MongoDB running at: ${inMemoryUri}`);
      
      await mongoose.disconnect();
      await mongoose.connect(inMemoryUri);
      console.log('✅ Connected to In-Memory MongoDB');
      connected = true;
    } catch (err) {
      console.error('❌ Failed to start and connect to In-Memory MongoDB:', err);
    }
  }

  if (connected) {
    await seedDatabase();
  }
}

connectDB();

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

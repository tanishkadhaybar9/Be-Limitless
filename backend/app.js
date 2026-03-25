const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');

const userRoutes = require('./routes/userRoutes');
const resourceRoutes = require('./routes/resourceRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/be_limitless', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected successfully!'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

// ✅ Schemas & Models
const Education = mongoose.model('Education', new mongoose.Schema({
    education_name: String,
    details: String
}), 'education');  // explicitly point to collection "education"

// Jobs
const Job = mongoose.model('job', new mongoose.Schema({
    job_name: String,
    details: String
}), 'job');

// Laws
const Law = mongoose.model('laws', new mongoose.Schema({
    law_name: String,
    details: String
}), 'laws');

// Skill Development
const SkillDevelopment = mongoose.model('skill_development', new mongoose.Schema({
    skill_name: String,
    details: String
}), 'skill_development');

// Career Opportunities
const CareerOpportunity = mongoose.model('career_opportunity', new mongoose.Schema({
    career_name: String,
    details: String
}), 'career_opportunity');

// Hostel Info
const HostelInfo = mongoose.model('hostel_info', new mongoose.Schema({
    hostel_name: String,
    capacity: Number,
    special_support: String,
    details: String
}), 'hostel_info');

// ✅ Health Check
app.get('/api/health', (req, res) => {
    res.json({ message: 'Your backend is running perfectly!' });
});

// ✅ Serve frontend
const frontendPath = path.join(__dirname, 'frontend');
app.use(express.static(frontendPath));
app.get('/', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
});

// ✅ API Endpoints
app.get('/api/education', async (req, res) => {
    const data = await Education.find();
    res.json(data);
});

app.get('/api/jobs', async (req, res) => {
    const data = await Job.find();
    res.json(data);
});

app.get('/api/laws', async (req, res) => {
    const data = await Law.find();
    res.json(data);
});

app.get('/api/skills', async (req, res) => {
    const data = await SkillDevelopment.find();
    res.json(data);
});

app.get('/api/careers', async (req, res) => {
    const data = await CareerOpportunity.find();
    res.json(data);
});

app.get('/api/hostels', async (req, res) => {
    const data = await HostelInfo.find();
    res.json(data);
});

// ✅ Other Routes
app.use('/api/users', userRoutes);
app.use('/api/resources', resourceRoutes);

// ✅ Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log('✅ Your backend is running perfectly!');
});

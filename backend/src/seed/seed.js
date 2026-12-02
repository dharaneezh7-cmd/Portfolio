import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Admin from '../models/Admin.js';
import Profile from '../models/Profile.js';
import About from '../models/About.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import Project from '../models/Project.js';
import Education from '../models/Education.js';
import Achievement from '../models/Achievement.js';
import SocialLink from '../models/SocialLink.js';
import ContactInformation from '../models/ContactInformation.js';
import SectionSetting from '../models/SectionSetting.js';
import CustomPage from '../models/CustomPage.js';
import CustomPageItem from '../models/CustomPageItem.js';
import { featureItems, featurePage } from './featuresData.js';

dotenv.config();

const seed = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not defined');
  await mongoose.connect(uri);

  console.log('Connected to MongoDB. Seeding data...');

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@example.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const adminName = process.env.ADMIN_NAME || 'Portfolio Admin';

  await Promise.all([
    Profile.deleteMany({}),
    About.deleteMany({}),
    Skill.deleteMany({}),
    Experience.deleteMany({}),
    Project.deleteMany({}),
    Education.deleteMany({}),
    Achievement.deleteMany({}),
    SocialLink.deleteMany({}),
    ContactInformation.deleteMany({}),
    SectionSetting.deleteMany({}),
  ]);

  let admin = await Admin.findOne({ email: adminEmail }).select('+password');
  if (!admin) {
    admin = await Admin.create({ name: adminName, email: adminEmail, password: adminPassword });
    console.log(`Admin created: ${adminEmail}`);
  } else {
    console.log(`Admin already exists: ${adminEmail}`);
  }

  await Profile.create({
    name: 'Dharaneesh',
    greeting: "Hi, I'm",
    roles: ['Software Developer', 'Full Stack Developer'],
    headline: 'Software Developer | Full Stack Developer',
    description: 'Building high-performance, scalable web apps that solve real-world problems.',
    profileImage: '/assets/profile.png',
    heroTags: ['React', 'TypeScript', 'Node.js', 'Python', 'MongoDB'],
    ctaPrimaryText: 'Explore My Work',
    ctaPrimaryLink: '/projects',
    ctaSecondaryText: 'Contact Me',
    ctaSecondaryLink: '/contact',
  });

  await About.create({
    title: 'About Me',
    subtitle: 'Building ideas into digital experiences.',
    paragraphs: [
      "I'm a Software Systems student and aspiring full-stack developer who enjoys building meaningful digital products.",
      'My interests include frontend development, backend architecture, database management, problem-solving, and exploring modern technologies.',
      'I believe in continuous learning, writing maintainable code, and creating applications that solve real-world problems.',
    ],
    highlights: [
      { label: 'Projects Built', value: '03+' },
      { label: 'Technologies', value: '10+' },
      { label: 'Learning Mindset', value: '100%' },
    ],
    displayOrder: 0,
    isEnabled: true,
  });

  await Skill.insertMany([
    { name: 'React.js', category: 'Frontend', proficiencyLevel: 'Advanced', icon: 'react', displayOrder: 1 },
    { name: 'TypeScript', category: 'Frontend', proficiencyLevel: 'Advanced', icon: 'typescript', displayOrder: 2 },
    { name: 'JavaScript', category: 'Frontend', proficiencyLevel: 'Advanced', icon: 'javascript', displayOrder: 3 },
    { name: 'Node.js', category: 'Backend', proficiencyLevel: 'Intermediate', icon: 'node', displayOrder: 4 },
    { name: 'Express.js', category: 'Backend', proficiencyLevel: 'Intermediate', icon: 'express', displayOrder: 5 },
    { name: 'MongoDB', category: 'Database', proficiencyLevel: 'Intermediate', icon: 'mongodb', displayOrder: 6 },
    { name: 'Python', category: 'Programming', proficiencyLevel: 'Intermediate', icon: 'python', displayOrder: 7 },
    { name: 'FastAPI', category: 'Backend', proficiencyLevel: 'Beginner', icon: 'fastapi', displayOrder: 8 },
    { name: 'C++', category: 'Programming', proficiencyLevel: 'Intermediate', icon: 'cpp', displayOrder: 9 },
    { name: 'Git & GitHub', category: 'Tools', proficiencyLevel: 'Advanced', icon: 'git', displayOrder: 10 },
  ]);

  await Project.insertMany([
    {
      name: 'Visual DSA',
      category: 'Learning Platform',
      description: 'An interactive platform to learn, visualize, and practice data structures and algorithms.',
      technologies: ['React', 'TypeScript', 'Python', 'MongoDB'],
      githubUrl: 'https://github.com/',
      liveDemoUrl: '',
      featured: true,
      displayOrder: 1,
    },
    {
      name: 'White Contact',
      category: 'Startup Platform',
      description: 'A platform connecting startup founders, investors, and communities in one ecosystem.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'MongoDB'],
      githubUrl: 'https://github.com/',
      liveDemoUrl: '',
      featured: true,
      displayOrder: 2,
    },
    {
      name: 'Developer Portfolio',
      category: 'Personal Project',
      description: 'A modern personal portfolio showcasing my skills, projects, and development journey.',
      technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
      githubUrl: 'https://github.com/',
      liveDemoUrl: '',
      featured: false,
      displayOrder: 3,
    },
  ]);

  await Experience.insertMany([
    {
      role: 'Full Stack Developer (Projects)',
      company: 'Personal & Academic Projects',
      location: 'India',
      startDate: '2024',
      endDate: 'Present',
      description: 'Designed and developed full-stack web applications with modern tooling and clean architecture.',
      highlights: [
        'Built interactive learning and startup platform concepts.',
        'Worked across frontend, backend APIs, and databases.',
      ],
      technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
      displayOrder: 1,
    },
  ]);

  await Education.insertMany([
    {
      institution: 'Your Institution',
      degree: 'Bachelor’s Degree',
      field: 'Software Systems',
      startDate: '2022',
      endDate: 'Present',
      description: 'Focused on software engineering, systems thinking, and modern application development.',
      displayOrder: 1,
    },
  ]);

  await Achievement.insertMany([
    {
      title: 'Continuous Learner',
      description: 'Consistently building and improving projects to strengthen full-stack development skills.',
      issuer: 'Self-driven',
      date: '2026',
      displayOrder: 1,
    },
  ]);

  await SocialLink.insertMany([
    { platform: 'GitHub', label: 'GitHub', url: 'https://github.com/', icon: 'github', displayOrder: 1 },
    { platform: 'LinkedIn', label: 'LinkedIn', url: 'https://linkedin.com/', icon: 'linkedin', displayOrder: 2 },
    { platform: 'Email', label: 'Email', url: 'mailto:your-email@example.com', icon: 'mail', displayOrder: 3 },
  ]);

  await ContactInformation.create({
    email: 'your-email@example.com',
    phone: '',
    location: 'India',
    headline: "Have an idea? Let's build it together.",
    subtext: "I'm always interested in learning, collaborating, and exploring new opportunities.",
    availability: 'Open to opportunities and collaborations',
    isEnabled: true,
  });

  await SectionSetting.insertMany([
    { key: 'home', label: 'Home', path: '/', enabled: true, displayOrder: 1 },
    { key: 'about', label: 'About', path: '/about', enabled: true, displayOrder: 2 },
    { key: 'skills', label: 'Skills', path: '/skills', enabled: true, displayOrder: 3 },
    { key: 'experience', label: 'Experience', path: '/experience', enabled: true, displayOrder: 4 },
    { key: 'projects', label: 'Projects', path: '/projects', enabled: true, displayOrder: 5 },
    { key: 'education', label: 'Education', path: '/education', enabled: true, displayOrder: 6 },
    { key: 'achievements', label: 'Achievements', path: '/achievements', enabled: true, displayOrder: 7 },
    { key: 'contact', label: 'Contact', path: '/contact', enabled: true, displayOrder: 8 },
  ]);

  const featuresPage = await CustomPage.findOneAndUpdate(
    { slug: featurePage.slug },
    { $set: featurePage },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  await CustomPageItem.deleteMany({ page: featuresPage._id });
  await CustomPageItem.insertMany(
    featureItems.map((item, index) => ({
      ...item,
      page: featuresPage._id,
      pagePath: featuresPage.path,
      displayOrder: index + 1,
      isEnabled: true,
    }))
  );
  console.log(`Features page seeded with ${featureItems.length} items.`);

  console.log('Seed completed successfully.');
  await mongoose.disconnect();
};

seed().catch(async (err) => {
  console.error('Seed failed:', err);
  try { await mongoose.disconnect(); } catch {}
  process.exit(1);
});

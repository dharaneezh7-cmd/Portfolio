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
import { asyncHandler } from '../utils/asyncHandler.js';

export const getPortfolio = asyncHandler(async (req, res) => {
  const [
    profile,
    about,
    skills,
    experience,
    projects,
    education,
    achievements,
    socialLinks,
    contact,
    sections,
    customPages,
    customPageItems,
  ] = await Promise.all([
    Profile.findOne({ isActive: { $ne: false } }).sort({ updatedAt: -1 }),
    About.find({ isEnabled: { $ne: false } }).sort({ displayOrder: 1, createdAt: 1 }),
    Skill.find({ isEnabled: { $ne: false } }).sort({ displayOrder: 1, name: 1 }),
    Experience.find({ isEnabled: { $ne: false } }).sort({ displayOrder: 1, createdAt: -1 }),
    Project.find({ isEnabled: { $ne: false } }).sort({ displayOrder: 1, createdAt: -1 }),
    Education.find({ isEnabled: { $ne: false } }).sort({ displayOrder: 1, createdAt: -1 }),
    Achievement.find({ isEnabled: { $ne: false } }).sort({ displayOrder: 1, createdAt: -1 }),
    SocialLink.find({ isEnabled: { $ne: false } }).sort({ displayOrder: 1, platform: 1 }),
    ContactInformation.findOne({ isEnabled: { $ne: false } }).sort({ updatedAt: -1 }),
    SectionSetting.find({ enabled: { $ne: false } }).sort({ displayOrder: 1 }),
    CustomPage.find({ enabled: { $ne: false } }).sort({ displayOrder: 1, createdAt: 1 }),
    CustomPageItem.find({ isEnabled: { $ne: false } }).sort({ displayOrder: 1, createdAt: 1 }),
  ]);

  res.json({
    status: 'success',
    data: {
      profile,
      about,
      skills,
      experience,
      projects,
      education,
      achievements,
      socialLinks,
      contact,
      sections,
      customPages,
      customPageItems,
    },
  });
});

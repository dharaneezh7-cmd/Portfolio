import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import dotenv from 'dotenv';

import Profile from './models/Profile.js';
import About from './models/About.js';
import Skill from './models/Skill.js';
import Experience from './models/Experience.js';
import Project from './models/Project.js';
import Education from './models/Education.js';
import Achievement from './models/Achievement.js';
import SocialLink from './models/SocialLink.js';
import ContactInformation from './models/ContactInformation.js';
import SectionSetting from './models/SectionSetting.js';
import CustomPage from './models/CustomPage.js';
import CustomPageItem from './models/CustomPageItem.js';
import StockHolding from './models/StockHolding.js';

import authRoutes from './routes/authRoutes.js';
import portfolioRoutes from './routes/portfolioRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import stockRoutes from './routes/stockRoutes.js';
import { createResourceRouter } from './routes/resourceRoutes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
app.set('trust proxy', 1);

const configuredOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const allowedOrigins = Array.from(
  new Set([...configuredOrigins, 'https://front-nu-blush.vercel.app'])
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/+$/, '');
      if (allowedOrigins.includes(cleanOrigin) || /\.vercel\.app$/i.test(cleanOrigin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/uploads', express.static(path.resolve('uploads')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/stocks', stockRoutes);

app.use('/api/profile', createResourceRouter(Profile));
app.use('/api/about', createResourceRouter(About));
app.use('/api/skills', createResourceRouter(Skill));
app.use('/api/experience', createResourceRouter(Experience));
app.use('/api/projects', createResourceRouter(Project));
app.use('/api/education', createResourceRouter(Education));
app.use('/api/achievements', createResourceRouter(Achievement));
app.use('/api/social-links', createResourceRouter(SocialLink));
app.use('/api/contact', createResourceRouter(ContactInformation));
app.use('/api/sections', createResourceRouter(SectionSetting));
app.use('/api/custom-pages', createResourceRouter(CustomPage));
app.use('/api/custom-page-items', createResourceRouter(CustomPageItem));
app.use('/api/holdings', createResourceRouter(StockHolding));

app.use(notFound);
app.use(errorHandler);

export default app;

import express from 'express';
import { protect, authorizeAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/AppError.js';

const router = express.Router();

router.post(
  '/',
  protect,
  authorizeAdmin,
  upload.single('file'),
  asyncHandler(async (req, res, next) => {
    if (!req.file) return next(new AppError('No file uploaded', 400));
    const base = `${req.protocol}://${req.get('host')}`;
    const url = `${base}/uploads/${req.file.filename}`;
    res.status(201).json({
      status: 'success',
      data: {
        filename: req.file.filename,
        path: `/uploads/${req.file.filename}`,
        url,
        mimetype: req.file.mimetype,
        size: req.file.size,
      },
    });
  })
);

export default router;

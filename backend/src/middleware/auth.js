import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const protect = asyncHandler(async (req, res, next) => {
  const cookieName = process.env.COOKIE_NAME || 'portfolio_token';
  const token = req.cookies?.[cookieName];

  if (!token) {
    throw new AppError('Not authenticated', 401);
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const admin = await Admin.findById(decoded.id);

  if (!admin) {
    throw new AppError('Admin account no longer exists', 401);
  }

  req.admin = admin;
  next();
});

export const authorizeAdmin = (req, res, next) => {
  if (!req.admin || req.admin.role !== 'admin') {
    return next(new AppError('Not authorized', 403));
  }
  next();
};

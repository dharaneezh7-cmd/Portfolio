import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/AppError.js';

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

const sendToken = (admin, statusCode, res) => {
  const token = signToken(admin._id);
  const cookieName = process.env.COOKIE_NAME || 'portfolio_token';
  const isProd = process.env.NODE_ENV === 'production';

  res.cookie(cookieName, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  const safeAdmin = {
    id: admin._id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  };

  res.status(statusCode).json({ status: 'success', data: { admin: safeAdmin } });
};

export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return next(new AppError('Email and password are required', 400));
  }

  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');
  if (!admin || !(await admin.comparePassword(password))) {
    return next(new AppError('Invalid credentials', 401));
  }

  sendToken(admin, 200, res);
});

export const logout = asyncHandler(async (req, res) => {
  const cookieName = process.env.COOKIE_NAME || 'portfolio_token';
  res.clearCookie(cookieName, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  });
  res.json({ status: 'success', message: 'Logged out' });
});

export const me = asyncHandler(async (req, res) => {
  const cookieName = process.env.COOKIE_NAME || 'portfolio_token';
  const token = req.cookies?.[cookieName];

  if (!token) {
    return res.json({ status: 'success', data: { admin: null } });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id);
    if (!admin) {
      return res.json({ status: 'success', data: { admin: null } });
    }
    return res.json({ status: 'success', data: { admin } });
  } catch {
    return res.json({ status: 'success', data: { admin: null } });
  }
});

export const updatePassword = asyncHandler(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!currentPassword || !newPassword) {
    return next(new AppError('Current and new password are required', 400));
  }
  if (newPassword.length < 8) {
    return next(new AppError('New password must be at least 8 characters', 400));
  }

  const admin = await Admin.findById(req.admin._id).select('+password');
  if (!admin || !(await admin.comparePassword(currentPassword))) {
    return next(new AppError('Current password is incorrect', 401));
  }
  admin.password = newPassword;
  await admin.save();
  sendToken(admin, 200, res);
});

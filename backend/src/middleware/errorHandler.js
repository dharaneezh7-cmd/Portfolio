import { AppError } from '../utils/AppError.js';

export const notFound = (req, res, next) => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
};

export const errorHandler = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof AppError)) {
    const statusCode = error.statusCode || (error.name === 'ValidationError' ? 400 : 500);
    const message = error.message || 'Internal Server Error';
    error = new AppError(message, statusCode);
  }

  if (err.name === 'CastError') {
    error = new AppError('Invalid resource identifier', 400);
  }
  if (err.code === 11000) {
    error = new AppError('Duplicate field value', 400, err.keyValue);
  }
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors || {}).map((e) => e.message);
    error = new AppError('Validation failed', 400, details);
  }
  if (err.name === 'JsonWebTokenError') {
    error = new AppError('Invalid authentication token', 401);
  }
  if (err.name === 'TokenExpiredError') {
    error = new AppError('Authentication token expired', 401);
  }

  const payload = {
    status: error.status,
    message: error.message,
  };
  if (error.details) payload.details = error.details;
  if (process.env.NODE_ENV !== 'production' && err.stack) payload.stack = err.stack;

  res.status(error.statusCode || 500).json(payload);
};

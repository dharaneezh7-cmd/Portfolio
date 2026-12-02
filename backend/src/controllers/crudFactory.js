import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/AppError.js';

const sanitizeSort = (query) => {
  if (query.sort) return query.sort.split(',').join(' ');
  return { displayOrder: 1, createdAt: 1 };
};

export const createOne = (Model) =>
  asyncHandler(async (req, res) => {
    const doc = await Model.create(req.body);
    res.status(201).json({ status: 'success', data: doc });
  });

export const getAll = (Model, options = {}) =>
  asyncHandler(async (req, res) => {
    const filter = { ...(options.filter || {}) };
    if (req.query.enabled === 'true') filter.isEnabled = true;
    if (req.query.enabled === 'all') delete filter.isEnabled;

    let query = Model.find(filter);
    if (options.populate) query = query.populate(options.populate);
    query = query.sort(sanitizeSort(req.query));

    const docs = await query;
    res.json({ status: 'success', results: docs.length, data: docs });
  });

export const getOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const doc = await Model.findById(req.params.id);
    if (!doc) return next(new AppError('Resource not found', 404));
    res.json({ status: 'success', data: doc });
  });

export const updateOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) return next(new AppError('Resource not found', 404));
    res.json({ status: 'success', data: doc });
  });

export const deleteOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) return next(new AppError('Resource not found', 404));
    res.status(204).send();
  });

export const reorderMany = (Model) =>
  asyncHandler(async (req, res, next) => {
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return next(new AppError('items array is required', 400));
    }
    const ops = items.map((item) =>
      Model.findByIdAndUpdate(item.id, { displayOrder: item.displayOrder }, { new: true })
    );
    await Promise.all(ops);
    res.json({ status: 'success', message: 'Order updated' });
  });

import express from 'express';
import { protect, authorizeAdmin } from '../middleware/auth.js';
import * as factory from '../controllers/crudFactory.js';

export const createResourceRouter = (Model, { publicRead = true } = {}) => {
  const router = express.Router();

  if (publicRead) {
    router.get('/', factory.getAll(Model));
    router.get('/:id', factory.getOne(Model));
  } else {
    router.get('/', protect, authorizeAdmin, factory.getAll(Model));
    router.get('/:id', protect, authorizeAdmin, factory.getOne(Model));
  }

  router.post('/', protect, authorizeAdmin, factory.createOne(Model));
  router.put('/reorder', protect, authorizeAdmin, factory.reorderMany(Model));
  router.patch('/:id', protect, authorizeAdmin, factory.updateOne(Model));
  router.put('/:id', protect, authorizeAdmin, factory.updateOne(Model));
  router.delete('/:id', protect, authorizeAdmin, factory.deleteOne(Model));

  return router;
};

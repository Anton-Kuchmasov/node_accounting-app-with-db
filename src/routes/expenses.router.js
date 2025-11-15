const { Router } = require('express');
const {
  getAll,
  getById,
  addOne,
  updateOne,
  deleteById,
} = require('./../controllers/expenses.controller.js');
//

const router = Router();

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', addOne);
router.patch('/:id', updateOne);
router.delete('/:id', deleteById);

module.exports = { router };

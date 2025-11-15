'use strict';

const {
  getAll: _getAll,
  getOne,
  addNew,
  updateOne: _updateOne,
  deleteOne,
} = require('./../services/expenses.service.js');
const { getOne: _getOne } = require('./../services/users.service.js');

const getAll = async (req, res) => {
  const { userId, categories, from, to } = req.query;

  const filteredExpenses = await _getAll({
    userId,
    categories,
    from,
    to,
  });

  res.status(200).json(filteredExpenses);
};

const getById = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    res.sendStatus(400);

    return;
  }

  const foundedExpense = await getOne(id);

  if (!foundedExpense) {
    res.sendStatus(404);

    return;
  }

  res.status(200).json(foundedExpense);
};

const addOne = async (req, res) => {
  const { userId, spentAt, title, amount, category, note } = req.body;

  // validation
  // note is optional
  if (
    !spentAt ||
    typeof spentAt !== 'string' ||
    !title ||
    typeof title !== 'string' ||
    !amount ||
    typeof amount !== 'number'
  ) {
    res.sendStatus(400);

    return;
  }

  // if User is not exist, let's throw 400 again
  const user = await _getOne(userId);

  if (!user) {
    res.sendStatus(400);

    return;
  }

  const newExpense = await addNew({
    userId,
    spentAt,
    title,
    amount,
    category,
    note,
  });

  res.status(201).json(newExpense);
};

const updateOne = async (req, res) => {
  const { id } = req.params;
  const { userId, spentAt, title, amount, category, note } = req.body;

  if (!id) {
    res.sendStatus(400);

    return;
  }

  const updatedExpense = await _updateOne(
    id,
    userId,
    spentAt,
    title,
    amount,
    category,
    note,
  );

  if (!updatedExpense) {
    res.sendStatus(404);

    return;
  }

  res.status(200).json(updatedExpense);
};

const deleteById = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    res.sendStatus(400);

    return;
  }

  const expToDelete = await getOne(id);

  if (!expToDelete) {
    res.sendStatus(404);

    return;
  }

  await deleteOne(id);
  res.sendStatus(204);
};

module.exports = {
  getAll,
  getById,
  addOne,
  updateOne,
  deleteById,
};

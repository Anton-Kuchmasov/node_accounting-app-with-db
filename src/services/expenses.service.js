/* eslint-disable function-paren-newline */
'use strict';

const { Expense } = require('../models/Expense.model');

const getAll = async ({ userId, categories, from, to }) => {
  let filteredExpenses = await Expense.findAll();

  if (userId) {
    filteredExpenses = filteredExpenses.filter((exp) => exp.userId === +userId);
  }

  if (categories) {
    filteredExpenses = filteredExpenses.filter((exp) =>
      categories.includes(exp.category),
    );
  }

  if (from) {
    filteredExpenses = filteredExpenses.filter((exp) => {
      const expDate = new Date(exp.spentAt);
      const fromDate = new Date(from);

      return expDate >= fromDate;
    });
  }

  if (to) {
    filteredExpenses = filteredExpenses.filter((exp) => {
      const expDate = new Date(exp.spentAt);
      const toDate = new Date(to);

      return expDate <= toDate;
    });
  }

  return filteredExpenses;
};

const getOne = async (id) => {
  const expense = await Expense.findByPk(id);

  return expense;
};

const addNew = async (newExpenseDto) => {
  const newExpense = await Expense.create(newExpenseDto);

  return newExpense;
};

const updateOne = async (
  id,
  userId,
  spentAt,
  title,
  amount,
  category,
  note,
) => {
  const [count, [updatedExpense]] = await Expense.update(
    {
      userId,
      spentAt,
      title,
      amount,
      category,
      note,
    },
    { where: { id }, returning: true },
  );

  if (!count) {
    return null;
  }

  return updatedExpense;
};

const deleteOne = async (id) => {
  const deletedResult = await Expense.destroy({ where: { id } });

  return deletedResult;
};

module.exports = {
  getAll,
  getOne,
  addNew,
  updateOne,
  deleteOne,
};

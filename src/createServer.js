'use strict';

const express = require('express');
const cors = require('cors');

const { router: userRouter } = require('./routes/users.router.js');
const { router: expensesRouter } = require('./routes/expenses.router.js');
const { User } = require('./models/User.model.js');
const { Expense } = require('./models/Expense.model.js');

const createServer = () => {
  const server = express();

  User.sync();
  Expense.sync();
  server.use(cors());

  server.use('/users', express.json(), userRouter);
  server.use('/expenses', express.json(), expensesRouter);

  return server;
};

module.exports = {
  createServer,
};

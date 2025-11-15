'use strict';

const { User } = require('../models/User.model.js');

const getAll = async () => {
  const allUsers = await User.findAll();

  return allUsers;
};

const getOne = async (id) => {
  const user = await User.findByPk(+id);

  return user;
};

const addUser = async (name) => {
  return User.create({ name });
};

const updateUser = async (id, name) => {
  const [count, [updatedUser]] = await User.update(
    { name },
    { where: { id }, returning: true },
  );

  if (!count) {
    return;
  }

  return updatedUser;
};

const removeUser = async (id) => {
  const deletedCount = await User.destroy({ where: { id } });

  return deletedCount;
};

module.exports = {
  getAll,
  getOne,
  addUser,
  updateUser,
  removeUser,
};

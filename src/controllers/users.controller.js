'use strict';

const usersService = require('./../services/users.service.js');

const getAll = async (req, res) => {
  const users = await usersService.getAll();

  res.status(200).json(users);
};

const getOne = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    res.sendStatus(400);

    return;
  }

  const user = await usersService.getOne(id);

  if (!user) {
    res.sendStatus(404);

    return;
  }

  res.status(200).json(user);
};

const addNew = async (req, res) => {
  const { name } = req.body;

  if (!name || typeof name !== 'string') {
    res.sendStatus(400);

    return;
  }

  const newUser = await usersService.addUser(name);

  res.status(201).json(newUser);
};

const updateOne = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  if (!id || !name) {
    res.sendStatus(400);

    return;
  }

  const userToUpdate = await usersService.getOne(id);

  if (!userToUpdate) {
    res.sendStatus(404);

    return;
  }

  const updatedUser = await usersService.updateUser(id, name);

  res.status(200).json(updatedUser);
};

const removeOne = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    res.sendStatus(404);

    return;
  }

  const count = await usersService.removeUser(id);

  if (count === 0) {
    res.sendStatus(404);

    return;
  }

  usersService.removeUser(id);

  res.sendStatus(204);
};

module.exports = {
  getAll,
  getOne,
  addNew,
  updateOne,
  removeOne,
};

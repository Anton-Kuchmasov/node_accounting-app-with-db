'use strict';

const usersController = require('./../controllers/users.controller.js');
const express = require('express');

const router = express.Router();

router.get('/', usersController.getAll);
router.get('/:id', usersController.getOne);
router.post('/', usersController.addNew);
router.patch('/:id', usersController.updateOne);
router.delete('/:id', usersController.removeOne);

module.exports = {
  router,
};

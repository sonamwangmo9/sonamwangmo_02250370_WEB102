const express = require('express');
const router = express.Router();
const userController = require('../controllers/usersController');

// GET /api/users - get all users
router.get('/', userController.getAllUsers);

// POST /api/users - create new user
router.post('/', userController.createUser);

// GET /api/users/:id - get user by ID
router.get('/:id', userController.getUserById);

// PUT /api/users/:id - update user
router.put('/:id', userController.updateUser);

// DELETE /api/users/:id - delete user
router.delete('/:id', userController.deleteUser);

module.exports = router;
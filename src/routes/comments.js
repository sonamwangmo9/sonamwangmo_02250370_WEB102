const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentsController');

// GET /api/comments - get all comments
router.get('/', commentController.getAllComments);

// POST /api/comments - create comment
router.post('/', commentController.createComment);

// GET /api/comments/:id - get comment by ID
router.get('/:id', commentController.getCommentById);

// PUT /api/comments/:id - update comment
router.put('/:id', commentController.updateComment);

// DELETE /api/comments/:id - delete comment
router.delete('/:id', commentController.deleteComment);

module.exports = router;
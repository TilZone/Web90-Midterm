import express from 'express';
import { createPost, updatePost } from '../controllers/post.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = express.Router();

// Route to create a new post
// This route is protected and requires authentication
router.post('/', authenticate, createPost);

// Route to update an existing post by its ID
// This route is protected and requires authentication
router.put('/:id', authenticate, updatePost);

export default router;

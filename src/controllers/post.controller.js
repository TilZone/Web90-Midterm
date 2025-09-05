import Post from '../models/post.model.js';

export const createPost = async (req, res) => {
    try {
        const { content } = req.body;
        const userId = req.user._id;

        if (!content || content.trim() === '') {
            return res.status(400).json({ message: 'Post content cannot be empty.' });
        }

        const newPost = new Post({
            userId,
            content,
        });

        await newPost.save();

        res.status(201).json({
            message: 'Post created successfully!',
            post: newPost,
        });

    } catch (error) {
        res.status(500).json({ message: 'An internal server error occurred.', error: error.message });
    }
};

export const updatePost = async (req, res) => {
    try {
        const { id: postId } = req.params;
        const { content } = req.body;
        const userId = req.user._id;

        if (!content || content.trim() === '') {
            return res.status(400).json({ message: 'Post content cannot be empty.' });
        }

        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: 'Post not found.' });
        }

        // It's crucial to convert ObjectId to string for a reliable comparison.
        if (post.userId.toString() !== userId.toString()) {
            return res.status(403).json({ message: 'Forbidden. You do not have permission to update this post.' });
        }

        post.content = content;
        await post.save();

        res.status(200).json({
            message: 'Post updated successfully!',
            post: post,
        });

    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(400).json({ message: 'Invalid post ID format.' });
        }
        res.status(500).json({ message: 'An internal server error occurred.', error: error.message });
    }
};

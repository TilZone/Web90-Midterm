import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId, // Reference to the User's _id
    ref: 'User',
    required: true,
  },
  content: {
    type: String,
    required: true,
    trim: true,
  },
}, {
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true,
});

const Post = mongoose.model('Post', postSchema);

export default Post;

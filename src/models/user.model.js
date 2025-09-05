import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
    trim: true, // Remove whitespace from both ends
  },
  email: {
    type: String,
    required: true,
    unique: true, // Ensure email is unique
    trim: true,
    lowercase: true, // Store email in lowercase
  },
  password: {
    type: String,
    required: true,
  },
  apiKey: {
    type: String,
    unique: true,
    sparse: true, // Allows multiple documents to have a null value for this field
  }
}, {
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true,
});

const User = mongoose.model('User', userSchema);

export default User;

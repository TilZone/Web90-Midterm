import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import crypto from 'crypto';

export const registerUser = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
      return res.status(400).json({ message: 'Please provide userName, email, and password.' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    // Salting adds a random element to the hash, making it much harder to crack.
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      userName,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({
      message: 'User registered successfully!',
      user: {
        id: newUser._id,
        userName: newUser.userName,
        email: newUser.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'An internal server error occurred.', error: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide both email and password.' });
    }

    const user = await User.findOne({ email });
    const isMatch = user ? await bcrypt.compare(password, user.password) : false;

    if (!user || !isMatch) {
      // Use a generic error message to prevent email enumeration attacks
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const randomString = crypto.randomUUID();
    const apiKey = `mern_${randomString}`;

    user.apiKey = apiKey;
    await user.save();

    res.status(200).json({
      message: 'Login successful!',
      apiKey: apiKey,
    });

  } catch (error) {
    res.status(500).json({ message: 'An internal server error occurred.', error: error.message });
  }
};
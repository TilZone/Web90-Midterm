import User from '../models/user.model.js';

export const authenticate = async (req, res, next) => {
    try {
        const apiKey = req.query.apiKey;

        if (!apiKey) {
            return res.status(401).json({ message: 'Authentication required. Please provide an apiKey.' });
        }

        const user = await User.findOne({ apiKey });
        if (!user) {
            return res.status(403).json({ message: 'Authentication failed. Invalid apiKey.' });
        }

        req.user = user;
        next();

    } catch (error) {
        res.status(500).json({ message: 'An error occurred during authentication.', error: error.message });
    }
};

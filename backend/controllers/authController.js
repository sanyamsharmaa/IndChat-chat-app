import user_module from '../models/userModal.js';
import { generateToken } from '../middleware/auth.js';

// Helper to set standard auth cookies
const setAuthCookies = (res, user, token) => {
    // 1. HTTP-Only JWT cookie for secure authentication & authorization
    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    // 2. Client-readable user info cookie (preserves compatibility with frontend document.cookie)
    const userCookieValue = JSON.stringify({
        id: user._id.toString(),
        name: user.name,
        mail: user.mail
    });

    res.cookie('user', userCookieValue, {
        httpOnly: false,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });
};

export const register = async (req, res) => {
    try {
        const { name, mail, password } = req.body;

        if (!name || !mail || !password) {
            return res.status(400).json({ success: false, msg: 'Name, email, and password are required.' });
        }

        const trimmedMail = mail.trim().toLowerCase();
        const trimmedName = name.trim();

        // Simple email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedMail)) {
            return res.status(400).json({ success: false, msg: 'Please provide a valid email address.' });
        }

        if (password.length < 6) {
            return res.status(400).json({ success: false, msg: 'Password must be at least 6 characters long.' });
        }

        // Check if user already exists
        const existingUser = await user_module.findOne({ mail: trimmedMail });
        if (existingUser) {
            return res.status(400).json({ success: false, msg: 'An account with this email already exists.' });
        }

        // Create new user
        const newUser = await user_module.create({
            name: trimmedName,
            mail: trimmedMail,
            password
        });

        const token = generateToken(newUser);
        setAuthCookies(res, newUser, token);

        return res.status(201).json({
            success: true,
            msg: 'Registration successful!',
            user: {
                id: newUser._id.toString(),
                name: newUser.name,
                mail: newUser.mail
            },
            token
        });
    } catch (err) {
        console.error('Registration error:', err);
        return res.status(500).json({ success: false, msg: 'Registration failed due to a server error.' });
    }
};

export const login = async (req, res) => {
    try {
        const { mail, password } = req.body;

        if (!mail || !password) {
            return res.status(400).json({ success: false, msg: 'Email and password are required.' });
        }

        const trimmedMail = mail.trim().toLowerCase();
        const user = await user_module.findOne({ mail: trimmedMail });

        if (!user) {
            return res.status(401).json({ success: false, msg: 'Invalid email or password.' });
        }

        // Validate password
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ success: false, msg: 'Invalid email or password.' });
        }

        const token = generateToken(user);
        setAuthCookies(res, user, token);

        return res.status(200).json({
            success: true,
            msg: 'Login successful!',
            user: {
                id: user._id.toString(),
                name: user.name,
                mail: user.mail
            },
            token
        });
    } catch (err) {
        console.error('Login error:', err);
        return res.status(500).json({ success: false, msg: 'Login failed due to a server error.' });
    }
};

export const logout = (req, res) => {
    res.clearCookie('token');
    res.clearCookie('user');
    return res.status(200).json({ success: true, msg: 'Logged out successfully.' });
};

export const getCurrentUser = async (req, res) => {
    try {
        const user = await user_module.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ success: false, msg: 'User not found.' });
        }
        return res.status(200).json({ success: true, user });
    } catch (err) {
        console.error('Get current user error:', err);
        return res.status(500).json({ success: false, msg: 'Failed to retrieve user details.' });
    }
};

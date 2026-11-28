import jwt from 'jsonwebtoken';

export const generateToken = (user) => {
    return jwt.sign(
        { id: user._id.toString(), name: user.name, mail: user.mail },
        process.env.JWT_SECRET || 'indchat_jwt_secret_key_2026',
        { expiresIn: '7d' }
    );
};

export const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET || 'indchat_jwt_secret_key_2026');
};

export const protect = (req, res, next) => {
    try {
        let token = null;

        // 1. Check HTTP-only cookie
        if (req.cookies && req.cookies.token) {
            token = req.cookies.token;
        }
        // 2. Check Authorization header
        else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ success: false, msg: 'Authentication required. No token provided.' });
        }

        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (err) {
        console.error('Auth middleware error:', err.message);
        return res.status(401).json({ success: false, msg: 'Unauthorized: Invalid or expired token.' });
    }
};

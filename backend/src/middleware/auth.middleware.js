const jwt = require('jsonwebtoken');
const User = require('../features/users/user.model');   

exports.protect = async (req, res, next) => {
    let token;

    // ✅ Read token from cookies
    if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
    }
  console.log("TOKEN:", token);
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized, no token'
        });
    }


    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
console.log("DECODED:", decoded);
        req.user = await User.findById(decoded.id).select('-password');
        console.log("DB USER:", req.user);
        if (!req.user) {
            return res.status(401).json({ message: "User not found" });
        }

        next();
    } catch (err) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized, token failed'
        });
    }
};

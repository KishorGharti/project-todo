import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ApiError } from '../utils/api.errors.js';
import { errorMiddleware } from '../middlewares/error.middleware.js';

export const loginController = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
       throw new ApiError(401,"User Not Found")
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
       throw new ApiError(400,"Incorrrect Password")
    }

    const token = jwt.sign(
{ userId: user._id },   // userId vaneko variable ho and user._id vaneko object id or unique id database ley deko
  process.env.JWT_SECRET,      // secret
  { expiresIn: '1h' }     // expiry
);

res.cookie('token', token, {
  httpOnly: true,  //cannot be accessed by frontend JS (security)
  maxAge: 60 * 60 * 1000 // 1 hour
});

res.status(200).json({ message: 'Login successful', token});

  
} catch (err) {
    next(err)
  }
};


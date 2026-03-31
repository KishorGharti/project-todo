import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import validator from 'validator';
import { ApiError } from '../utils/api.errors.js';
import { errorMiddleware } from '../middlewares/error.middleware.js';


export const registerController = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;//yo line ley postman baata leko data vitra vako varriable name email password maa store garxa tespaxi balla muni create user maa gayera naya create banxa

    if (!validator.isEmail(email)){
    throw new ApiError(401,"Email is invalid")
    }
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
       throw new ApiError(401,"User already exist")
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    

    res.status(201).json({ message: 'User registered successfully', user });
  } catch (err) {
    next(err)
  }

  
};
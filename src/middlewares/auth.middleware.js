import jwt from 'jsonwebtoken';
import { loginController  } from '../controllers/login.controller.js';
import { ApiError } from '../utils/api.errors.js';
import { errorMiddleware } from '../middlewares/error.middleware.js';

export const authMiddleware = async (req, res, next) => {
  try {
const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

//console.log("Token received:", token); 

// authMiddleware
 const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // attach user to request

    next(); 
  } catch (err) {
    if (err.name === "TokenExpiredError") {
       throw new ApiError(401,"Token Expired")
    }
    next(err)
  }
};

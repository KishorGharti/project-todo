import express from 'express'
import cookieParser from 'cookie-parser';
import dashboardRoutes from './routes/auth.routes.js';
import { ApiError } from './utils/api.errors.js';
import { errorMiddleware } from './middlewares/error.middleware.js';
import dotenv from 'dotenv';
dotenv.config(); // <--- this loads .env
import authRoutes from './routes/auth.routes.js';//auth.routes baata jun file export vaaxa tyo import hunxa(yo case maa router vanney vaaxa)


const app = express()

app.use(express.json());
app.use(cookieParser());




app.use('/api/auth', authRoutes);


app.use('/api', dashboardRoutes);






app.use(errorMiddleware);

export default app;
import app from './app.js';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
dotenv.config(); // <--- this loads .env

connectDB();
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


console.log('hello');
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config(); // <--- this loads .env


const connectDB = async () => {try{
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected!'));
console.log('connected successfully')}catch(err){
console.error('cannot connect to mongodb',err.message);
process.exit(1);
}
};
export default connectDB 
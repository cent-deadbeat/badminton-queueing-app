import express from 'express';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import playerRouter from './router/userRouter.js';
import userRouter from './router/userRouter.js';
import cors from 'cors';

dotenv.config();

const app = express();

app.use(
  cors({
    origin:"http://localhost:5173"
  })
)

app.use(express.json());

app.use('/api/player', playerRouter);
app.use('/api/user', userRouter);

connectDB().then(() => {
  
  app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
  });
});
import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import path from "path";
import fs from 'fs';

import connectDB from './config/mangodb.js'
import authRouter from './routes/authRoutes.js'
import userRouter from "./routes/userRoutes.js";


import issueRouter from "./routes/issueRoutes.js";

const app = express();
const port = process.env.PORT || 4000

// Ensure uploads directory exists
const _dirname = path.resolve();
const uploadDir = path.join(_dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

connectDB();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'], credentials: true }))

//API EndPoints
app.get('/', (req, res) => res.send("API is working"));
app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)
app.use('/api/issues', issueRouter);
app.use('/uploads', express.static(path.join(_dirname, '/uploads')));

app.listen(port, () => console.log(`Server started on PORT:${port}`));
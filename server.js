import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'
import 'dotenv/config'
import { connectDB } from './config/db.js';
import userRouter from './routes/userRoutes.js';
import resultRouter from './routes/resultRoutes.js';

const app = express();
const port = 4000;
dotenv.config();

//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true}));

//db
connectDB();

//routes
app.use('/api/auth', userRouter);
app.use('/api/results', resultRouter);

app.get('/', (req,res) =>{
    res.send("api is working");
});

app.listen(port , ()=>{
    console.log(`Server started on http://localhost:${port} `);
})
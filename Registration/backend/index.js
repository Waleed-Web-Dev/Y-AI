import express from 'express';
import {connectToDatabase} from "./database/connectionToDatabase.js";
import dotenv from "dotenv";
import authRoutes from "./routes/auth-route.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();
let PORT = process.env.PORT || 3000;


dotenv.config();
connectToDatabase();

app.use(cors({origin: process.env["CLIENT_URL "], credentials: true}));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes)

app.get('/', (req, res) => {
    res.send('Hello World!!');
});

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
})
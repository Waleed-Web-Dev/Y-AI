import express from 'express';
import {connectToDatabase} from "./database/connectionToDatabase.js";
import dotenv from "dotenv";
import authRoutes from "./routes/auth-route.js";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();


const app = express();
app.use(cors({origin: "http://localhost:5173", credentials: true}));
app.use(express.json());
app.use(cookieParser());

let PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello World!!');
});

connectToDatabase();

app.use('/api/auth', authRoutes)

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
})
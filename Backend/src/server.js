import express from "express";
import authRouter from "./routes/auth.route.js";
import dotenv from "dotenv";
import { postGresConnect } from "./config/DB.postgres.connect.js";
dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();

postGresConnect();

app.use("/api/auth", authRouter);

app.listen(PORT, () => console.log(`server running on ${PORT}`));

import express from "express";
const authRouter = express.Router();

export const login = (req, res) => res.send("loginRoute");

export default authRouter;

import express from "express";

import dotenv from "dotenv";

import cookieParser from "cookie-parser";

import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();


// CONNECT DATABASE

connectDB();


// MIDDLEWARE

app.use(express.json());

app.use(cookieParser());


// ROUTES

app.use("/api/auth", authRoutes);


app.listen(process.env.PORT, () => {

    console.log("Server Running");

});
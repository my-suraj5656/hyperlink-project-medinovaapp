import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import conn from "./database/Connection/connection.js";
import authRoutes1 from "./module/v1/Auth/routes/authRoute.js";
import userRoutes1 from "./module/v1/User/routes/userRoute.js";

const app = express();
app.use(express.json());
app.use(express.text());
app.use(cookieParser());

app.use(cors());
dotenv.config();

// auth-Routes
app.use("/api/v1/auth", authRoutes1);

// user-Routes
app.use("/api/v1/user", userRoutes1);

// Listen to port
conn().then(() => {
  try {
    const port = process.env.Port || 9050;
    app.listen(port, () => {
      console.log("Server is running on PORT", port);
    });
  } catch (error) {
    console.log("Failed to connect", error);
  }
});

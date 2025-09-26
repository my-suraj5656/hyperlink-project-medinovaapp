import dotenv from "dotenv";
dotenv.config();

const GLOBALS = {
  MONGO_URI: process.env.MONGO_URI,
  KEY: process.env.KEY,
  IV: process.env.IV,
  SECRETKEY: process.env.JWT_SECRET,
  EMAIL_USER: process.env.EMAIL_ID,
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD,
  BASE_URL: process.env.BASE_URL,
};
export default GLOBALS;

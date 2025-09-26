import mongoose from "mongoose";
import GLOBALS from "../../config/constants.js";

const conn = async () => {
  try {
    await mongoose.connect(GLOBALS.MONGO_URI);
    console.log("Database connected successfully");
  } catch (error) {
    console.log(error);
  }
};

export default conn;

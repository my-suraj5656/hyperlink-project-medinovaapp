import mongoose from "mongoose";

const mainUserSchema = new mongoose.Schema(
  {
    login_type: {
      type: String,
      enum: ["N", "F", "G", "T", "A"],
      default: "N",
    },
    social_id: {
      type: String,
    },
    fullname: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
    },
    role: {
      type: String,
      enum: ["User", "Doctor"],
      default: "User",
      required: true,
    },
    profile: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "role",
    },
  },
  {
    timestamps: true,
  }
);

const MainUser = mongoose.model("MainUser", mainUserSchema);

export default MainUser;

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MainUser",
      required: true,
    },
    avatar: {
      type: String,
      default: "https://example.com/default-avatar.png",
    },
    fullname: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      unique: true,
      trim: true,
    },

    history: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "History",
      },
    ],

    // Delivery addresses
    addresses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Address",
      },
    ],

    // Favourite products
    favourites: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Favourite",
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;

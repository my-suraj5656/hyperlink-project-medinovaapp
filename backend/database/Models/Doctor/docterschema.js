import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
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
      required: true,
      lowercase: true,
    },
    phone: {
      type: String,
    },
    specialization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Specialization"
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 4.5,
    },
    bio: {
      type: String,
      maxlength: 500,
    },
    workingHours: [
      {
        day: {
          type: String,
          enum: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
        },
        startTime: String,
        endTime: String,
      },
    ],
    availableDates: [
      {
        date: Date,
        slots: [
          {
            time: String,
            isBooked: { type: Boolean, default: false },
            appointmentId: {
              type: mongoose.Schema.Types.ObjectId,
              ref: "Appointment",
            },
          },
        ],
      },
    ],
    addresses: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Address",
    },
  },
  { timestamps: true }
);

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;

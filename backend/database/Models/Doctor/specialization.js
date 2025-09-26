import mongoose from "mongoose";
const specializationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Specialization = mongoose.model("Specialization", specializationSchema);
export default Specialization;

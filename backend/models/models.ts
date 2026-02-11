import mongoose, {Schema } from "mongoose";


const StudentSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    grade: {
      type: String,
      required: true,
    },
    enrollmentDate: {
      type: Date, // stored as real Date in MongoDB
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
export const StudentModel = mongoose.model("Students",StudentSchema);
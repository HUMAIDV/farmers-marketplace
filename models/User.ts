import mongoose, { Schema, model, models } from "mongoose";

const userSchema = new Schema(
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
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["buyer", "farmer"],
      default: "buyer",
    },
    location: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

const User = models.User || model("User", userSchema);

export default User;
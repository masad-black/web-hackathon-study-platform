import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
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
    universityDetails: {
      university: {
        type: String,
        required: true,
      },
      department: {
        type: String,
        required: true,
      },
      currentSemester: {
        type: String,
        required: true,
      },
    },
    profileImage: {
      type: String, // base64 image string
      required: false,
    },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);
export default User;

import mongoose, { Schema } from "mongoose";

const studyGroupSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  courseName: {
    type: String,
    required: true,
  },
  courseCode: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  studyTopics: {
    type: [String],
    required: true,
  },
  maxMembers: {
    type: Number,
    required: true,
    min: 3,
    max: 10,
  },
  members: [
    {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  creator: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  meetingSchedule: {
    days: {
      type: [String],
      required: true,
    },
    preferredTime: {
      type: String,
      required: true,
    },
  },
  meetingLocation: {
    type: String,
    required: true,
  },
  isPublic: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

//  Prevent model overwrite upon hot-reload in Next.js
const StudyGroup =
  mongoose.models.StudyGroup || mongoose.model("StudyGroup", studyGroupSchema);

export default StudyGroup;

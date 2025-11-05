import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;
console.log(MONGO_URI);
if (!MONGO_URI) {
  throw new Error("MONGO_URI is not defined in .env.local file");
}

let isConnected = false;

export const connect = async () => {
  if (isConnected) {
    console.log("Already connected to MongoDB");
    return;
  }

  try {
    const db = await mongoose.connect(MONGO_URI);
    isConnected = db.connections[0].readyState;
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
    throw new Error("Database connection failed");
  }
};

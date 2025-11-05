import { NextResponse } from "next/server";
import { connect } from "../../../../../utils/db";
import StudyGroup from "../../../../../models/group.Shema";

export async function GET() {
  try {
    // 1️⃣ Connect to MongoDB
    await connect();

    // 2️⃣ Fetch all groups
    const groups = await StudyGroup.find().populate("creator", "name email");

    // 3️⃣ Return groups
    return NextResponse.json({ groups }, { status: 200 });
  } catch (error) {
    console.error("Error fetching all groups:", error);
    return NextResponse.json(
      { message: "Failed to fetch groups", error: error.message },
      { status: 500 }
    );
  }
}

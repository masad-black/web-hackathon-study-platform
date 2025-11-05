import { NextResponse } from "next/server";
import { auth } from "@/auth"; // NextAuth session helper
import { connect } from "../../../../../utils/db";
import StudyGroup from "../../../../../models/group.Shema";

export async function GET(req) {
  try {
    // 1️⃣ Authenticate user
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id || session.user._id;

    if (!userId) {
      return NextResponse.json(
        { message: "User ID not found in session" },
        { status: 400 }
      );
    }

    // 2️⃣ Connect to MongoDB
    await connect();

    // 3️⃣ Fetch groups created by this user
    const groups = await StudyGroup.find({ creator: userId });

    // 4️⃣ Return groups
    return NextResponse.json({ groups }, { status: 200 });
  } catch (error) {
    console.error("Error fetching user groups:", error);
    return NextResponse.json(
      { message: "Failed to fetch groups", error: error.message },
      { status: 500 }
    );
  }
}

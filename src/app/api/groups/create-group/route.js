import { NextResponse } from "next/server";
import { auth } from "@/auth"; // NextAuth session helper
import { connect } from "../../../../../utils/db";
import StudyGroup from "../../../../../models/group.Shema";

export async function POST(req) {
  try {
    // ✅ 1. Authenticate user
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // ✅ 2. Connect to MongoDB
    await connect();

    // ✅ 3. Parse request body
    const {
      name,
      courseName,
      courseCode,
      description,
      studyTopics,
      maxMembers,
      meetingSchedule,
      meetingLocation,
      isPublic,
    } = await req.json();

    // ✅ 4. Get user ID from session
    const creatorId = session.user.id || session.user._id;

    if (!creatorId) {
      return NextResponse.json(
        { message: "User ID not found in session" },
        { status: 400 }
      );
    }

    // ✅ 5. Create new study group
    const newGroup = await StudyGroup.create({
      name,
      courseName,
      courseCode,
      description,
      studyTopics,
      maxMembers,
      meetingSchedule,
      meetingLocation,
      isPublic,
      creator: creatorId,
      members: [creatorId], // creator joins automatically
    });

    // ✅ 6. Return success response
    return NextResponse.json(
      {
        message: "Study group created successfully",
        group: newGroup,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating study group:", error);
    return NextResponse.json(
      { message: "Failed to create group", error: error.message },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import StudyGroup from "../../../../../../models/group.Shema";
import { connect } from "../../../../../../utils/db";
import { auth } from "@/auth";

export async function GET(req, { params }) {
  try {
    await connect();

    const { id } = await params;
    if (!id) {
      return NextResponse.json(
        { message: "Group ID is required" },
        { status: 400 }
      );
    }

    const group = await StudyGroup.findById(id)
      .populate("creator", "name email")
      .populate("members", "name email");

    if (!group) {
      return NextResponse.json({ message: "Group not found" }, { status: 404 });
    }

    return NextResponse.json({ group }, { status: 200 });
  } catch (error) {
    console.error("Error fetching group:", error);
    return NextResponse.json(
      { message: "Failed to fetch group", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req, { params }) {
  try {
    await connect();

    // 1️⃣ Authenticate user
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    const userId = session.user.id || session.user._id;

    // 2️⃣ Get group ID
    const { id } = await params;
    if (!id) {
      return NextResponse.json(
        { message: "Group ID is required" },
        { status: 400 }
      );
    }

    // 3️⃣ Add user to members (if not already)
    const group = await StudyGroup.findByIdAndUpdate(
      id,
      { $addToSet: { members: userId } }, // prevents duplicates
      { new: true }
    ).populate("members", "name email");

    if (!group) {
      return NextResponse.json({ message: "Group not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Joined group successfully", group },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error joining group:", error);
    return NextResponse.json(
      { message: "Failed to join group", error: error.message },
      { status: 500 }
    );
  }
}

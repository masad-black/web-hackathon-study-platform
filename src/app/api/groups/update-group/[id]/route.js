import { NextResponse } from "next/server";
import { auth } from "@/auth"; // NextAuth session helper
import StudyGroup from "../../../../../../models/group.Shema";
import { connect } from "../../../../../../utils/db";

export async function PATCH(req, { params }) {
  try {
    // 1️⃣ Authenticate user
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id || session.user._id;

    // 2️⃣ Connect to MongoDB
    await connect();

    // 3️⃣ Get group ID from params
    const { id } = await params; // assuming your route is like /api/groups/[id]

    if (!id) {
      return NextResponse.json(
        { message: "Group ID is required" },
        { status: 400 }
      );
    }

    // 4️⃣ Parse request body
    const updates = await req.json();

    // 5️⃣ Find the group created by current user
    const group = await StudyGroup.findOne({ _id: id, creator: userId });

    if (!group) {
      return NextResponse.json(
        { message: "Group not found or you are not the creator" },
        { status: 404 }
      );
    }

    // 6️⃣ Update group fields
    Object.keys(updates).forEach((key) => {
      group[key] = updates[key];
    });

    await group.save();

    // 7️⃣ Return updated group
    return NextResponse.json(
      { message: "Group updated successfully", group },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating group:", error);
    return NextResponse.json(
      { message: "Failed to update group", error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    // 1️⃣ Authenticate user
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id || session.user._id;

    // 2️⃣ Connect to MongoDB
    await connect();

    // 3️⃣ Get group ID from params
    const { id } = await params;
    if (!id) {
      return NextResponse.json(
        { message: "Group ID is required" },
        { status: 400 }
      );
    }

    // 4️⃣ Find and delete the group created by this user
    const deletedGroup = await StudyGroup.findOneAndDelete({
      _id: id,
      creator: userId,
    });

    if (!deletedGroup) {
      return NextResponse.json(
        { message: "Group not found or you are not the creator" },
        { status: 404 }
      );
    }

    // 5️⃣ Return success response
    return NextResponse.json(
      { message: "Group deleted successfully", group: deletedGroup },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting group:", error);
    return NextResponse.json(
      { message: "Failed to delete group", error: error.message },
      { status: 500 }
    );
  }
}

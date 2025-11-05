import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { connect } from "../../../../../../utils/db";
import User from "../../../../../../models/user.Schema";

export const PATCH = async (req) => {
  try {
    await connect();

    const session = await auth();
    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized access — please log in" },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const data = await req.json();

    // 🧩 Example: update only allowed fields
    const allowedFields = [
      "name",
      "email",
      "profileImage",
      "universityDetails",
    ];
    const updateData = {};

    for (const key of allowedFields) {
      if (data[key] !== undefined) {
        updateData[key] = data[key];
      }
    }

    // 🔒 Update the user's record
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json(
      {
        message: "✅ Profile updated successfully",
        user: updatedUser,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
};

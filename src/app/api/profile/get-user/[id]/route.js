import { auth } from "@/auth";
import { getServerSession } from "next-auth";
// import { authOptions } from "../auth/[...nextauth]/route";
import { NextResponse } from "next/server";
import { connect } from "../../../../../../utils/db";

export const GET = async (req, { params }) => {
  try {
    await connect();
    const session = await auth();

    // Check if user is logged in
    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized access — please log in" },
        { status: 401 }
      );
    }
    // Extract the logged-in user's id
    const sessionUserId = session.user.id;

    // Extract id from URL params

    const requestedId = params?.id;
    console.log(requestedId);
    console.log(session);
    // Compare both IDs
    if (sessionUserId !== requestedId) {
      return NextResponse.json(
        { message: "Access denied — You can only access your own data" },
        { status: 403 }
      );
    }

    // ✅ Continue with DB query or logic
    // const userData = await User.findById(requestedId);

    return NextResponse.json(
      { message: "Access granted", user: session.user },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error verifying session:", error);
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
};

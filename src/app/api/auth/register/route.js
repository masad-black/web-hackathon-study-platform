// import { connect } from "@/utils/db";
// import User from "@/models/User";
import bcrypt from "bcryptjs";
import { connect } from "../../../../../utils/db";
import User from "../../../../../models/user.Schema";

export const POST = async (req) => {
  try {
    await connect();

    const { name, email, password, universityDetails, profileImage } =
      await req.json();

    console.log("data: ", name, email, password, universityDetails);

    // Basic field validation
    if (!name || !email || !password) {
      return Response.json(
        { success: false, message: "Name, email, and password are required." },
        { status: 400 }
      );
    }

    // Check university details
    if (
      !universityDetails ||
      !universityDetails.university ||
      !universityDetails.department ||
      !universityDetails.currentSemester
    ) {
      return Response.json(
        {
          success: false,
          message:
            "University details (university, department, currentSemester) are required.",
        },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return Response.json(
        { success: false, message: "User already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      universityDetails,
      profileImage: profileImage || "", // store if exists, else empty string
    });

    await newUser.save();

    return Response.json(
      { success: true, message: "User registered successfully", user: newUser },
      { status: 201 }
    );
  } catch (error) {
    console.error("❌ Error registering user:", error);
    return Response.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
};

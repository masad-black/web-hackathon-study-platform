import axios from "axios";
import { redirect } from "next/dist/server/api-utils";

export default async function registerNewUser(formData, profileImage) {
  // console.log("✅ Server Action Triggered", formData);
  const data = {
    name: formData.name,
    email: formData.email,
    password: formData.password,
    profileImage,
    universityDetails: {
      department: formData.department,
      university: formData.university,
      currentSemester: formData.sementer,
    },
  };

  const res = await axios.post("/api/auth/register", data);

  console.log("res: ", res);

  return true;
}

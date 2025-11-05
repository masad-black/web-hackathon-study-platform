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
      semester: formData.sementer,
    },
  };

  const res = axios.post("api/auth/register", {
    ...data,
  });

  return true;
}

"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  User,
  Mail,
  Lock,
  BookOpen,
  Building2,
  GraduationCap,
  Upload,
  Eye,
  EyeOff,
} from "lucide-react";

import { departments, universities, semester } from "@/utils/constant";
import registerNewUser from "@/form-actions/register-action";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const { register, handleSubmit } = useForm();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [profilePreview, setProfilePreview] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    university: "",
    department: "",
    currentSemester: "",
    profileImage: "",
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePreview(reader.result);
        setFormData((prev) => ({
          ...prev,
          profileImage: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFormSubmit = async (formData) => {
    console.log("form data: ", formData);
    console.log("image", profilePreview);

    const result = await registerNewUser(formData, profilePreview);

    if (!result) {
      alert("something went wrong");
    }

    router.push("/auth/login");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "#F4F4F4" }}
    >
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen size={40} style={{ color: "#0C2B4E" }} />
            <h1 className="text-4xl font-bold" style={{ color: "#0C2B4E" }}>
              StudyHub
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Join the community and start your learning journey
          </p>
        </div>

        <form
          onSubmit={handleSubmit((data) => {
            handleFormSubmit(data);
          })}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="p-8 md:p-12">
            <h2
              className="text-3xl font-bold mb-2"
              style={{ color: "#0C2B4E" }}
            >
              Create Account
            </h2>
            <p className="text-gray-600 mb-8">
              Fill in your details to get started
            </p>

            <div className="flex justify-center mb-8">
              <div className="relative">
                <div
                  className="w-32 h-32 rounded-full flex items-center justify-center overflow-hidden border-4 cursor-pointer transition-all hover:border-opacity-80"
                  style={{
                    borderColor: "#1D546C",
                    backgroundColor: profilePreview ? "transparent" : "#F4F4F4",
                  }}
                  onClick={() =>
                    document.getElementById("profileImageInput").click()
                  }
                >
                  {profilePreview ? (
                    <img
                      src={profilePreview}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User size={48} style={{ color: "#1D546C" }} />
                  )}
                </div>
                <button
                  type="button"
                  className="absolute bottom-0 right-0 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: "#1A3D64" }}
                  onClick={() =>
                    document.getElementById("profileImageInput").click()
                  }
                >
                  <Upload size={18} />
                </button>
                <input
                  id="profileImageInput"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                  name="profileImage"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#0C2B4E" }}
                >
                  Full Name *
                </label>
                <div className="relative">
                  <User
                    size={20}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    name="name"
                    {...register("name")}
                    // required
                    placeholder="Enter your full name"
                    className="w-full pl-12 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors"
                    style={{ borderColor: "#E5E7EB" }}
                    onFocus={(e) => (e.target.style.borderColor = "#1A3D64")}
                    onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#0C2B4E" }}
                >
                  Email Address *
                </label>
                <div className="relative">
                  <Mail
                    size={20}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="email"
                    name="email"
                    {...register("email")}
                    // required
                    placeholder="your.email@university.edu"
                    className="w-full pl-12 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors"
                    style={{ borderColor: "#E5E7EB" }}
                    onFocus={(e) => (e.target.style.borderColor = "#1A3D64")}
                    onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
                  />
                </div>
              </div>

              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#0C2B4E" }}
                >
                  Password *
                </label>
                <div className="relative">
                  <Lock
                    size={20}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    {...register("password")}
                    // required
                    placeholder="Create a strong password"
                    className="w-full pl-12 pr-12 py-3 border-2 rounded-lg focus:outline-none transition-colors"
                    style={{ borderColor: "#E5E7EB" }}
                    onFocus={(e) => (e.target.style.borderColor = "#1A3D64")}
                    onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="md:col-span-2 mt-4">
                <h3
                  className="text-xl font-semibold mb-4"
                  style={{ color: "#0C2B4E" }}
                >
                  University Details
                </h3>
              </div>

              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#0C2B4E" }}
                >
                  University *
                </label>
                <div className="relative">
                  <Building2
                    size={20}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <select
                    name="university"
                    {...register("university")}
                    className="w-full pl-12 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none"
                    style={{ borderColor: "#E5E7EB" }}
                    onFocus={(e) => (e.target.style.borderColor = "#1A3D64")}
                    onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
                  >
                    <option value="">Select your University</option>
                    <ul>
                      {universities.map((uni) => (
                        <>
                          <option value={uni}>{uni}</option>
                        </>
                      ))}
                    </ul>
                  </select>
                </div>
              </div>

              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#0C2B4E" }}
                >
                  Department *
                </label>
                <div className="relative">
                  <GraduationCap
                    size={20}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <select
                    name="department"
                    {...register("department")}
                    className="w-full pl-12 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none"
                    style={{ borderColor: "#E5E7EB" }}
                    onFocus={(e) => (e.target.style.borderColor = "#1A3D64")}
                    onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
                  >
                    <option value="">Select your department</option>
                    <ul>
                      {departments.map((dep) => (
                        <>
                          <option value={dep}>{dep.toLocaleUpperCase()}</option>
                        </>
                      ))}
                    </ul>
                  </select>
                </div>
              </div>

              <div className="md:col-span-2">
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#0C2B4E" }}
                >
                  Current Semester *
                </label>
                <div className="relative">
                  <BookOpen
                    size={20}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <select
                    name="currentSemester"
                    {...register("sementer")}
                    // required
                    className="w-full pl-12 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none"
                    style={{ borderColor: "#E5E7EB" }}
                    onFocus={(e) => (e.target.style.borderColor = "#1A3D64")}
                    onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
                  >
                    <option value="">Select your semester</option>
                    <ul>
                      {semester.map((sem) => (
                        <>
                          <option value={sem}>{sem}st Semester</option>
                        </>
                      ))}
                    </ul>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-8 py-4 rounded-lg text-white font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg"
              style={{ backgroundColor: "#1A3D64" }}
            >
              Create Account
            </button>

            <p className="text-center mt-6 text-gray-600">
              Already have an account?{" "}
              <a
                href="/auth/login"
                className="font-semibold hover:underline"
                style={{ color: "#1A3D64" }}
              >
                Log In
              </a>
            </p>
          </div>
        </form>

        <p className="text-center mt-8 text-gray-500 text-sm">
          © 2024 StudyHub. All rights reserved.
        </p>
      </div>
    </div>
  );
}

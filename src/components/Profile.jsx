"use client";

import { User } from "lucide-react";
import { useState } from "react";

import ProfileUpdateForm from "@/forms/ProfileForm";
import { useSession } from "next-auth/react";

export default function Profile() {
  const [showProfileForm, setShowForm] = useState(false);
  const { data: session } = useSession();

  const user = session?.user;

  console.log(user);

  return (
    <div className="bg-white w-full h-full p-4">
      <h1 className="text-3xl font-bold mb-6" style={{ color: "#0C2B4E" }}>
        Profile
      </h1>

      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="flex items-start gap-6 mb-8">
          <div className="w-24 h-24 rounded-full">
            <img
              src={user?.profile}
              alt="image"
              srcset=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#0C2B4E" }}
            >
              {user?.name}
            </h2>
            {/* <button
              className="px-6 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
              style={{ backgroundColor: "#1A3D64" }}
              onClick={() => setShowForm(!showProfileForm)}
            >
              Edit Profile
            </button> */}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <div>
            <h3
              className="text-lg font-semibold mb-3"
              style={{ color: "#0C2B4E" }}
            >
              Personal Information
            </h3>
            <div className="space-y-3">
              <InfoRow label="Email" value={user?.email} />
              <InfoRow label="Reg No" value={user?.id} />
              <InfoRow
                label="University"
                value={user?.universityDetails.university}
              />
              <InfoRow
                label="Department"
                value={user?.universityDetails.department}
              />
              <InfoRow
                label="Semester"
                value={user?.universityDetails.currentSemester}
              />
            </div>
          </div>
        </div>
      </div>

      {/* {showProfileForm && <ProfileUpdateForm />} */}
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between py-2 border-b border-gray-200">
      <span className="text-gray-600">{label}</span>
      <span className="font-medium" style={{ color: "#0C2B4E" }}>
        {value}
      </span>
    </div>
  );
}

import { User } from "lucide-react";
import { useState } from "react";

export default function Profile() {
  const [showProfileForm, setShowForm] = useState(false);
  return (
    <div className="bg-white w-full h-full p-4">
      <h1 className="text-3xl font-bold mb-6" style={{ color: "#0C2B4E" }}>
        Profile
      </h1>

      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="flex items-start gap-6 mb-8">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-white text-3xl"
            style={{ backgroundColor: "#1D546C" }}
          >
            <User size={48} />
          </div>
          <div className="flex-1">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#0C2B4E" }}
            >
              John Doe
            </h2>
            <p className="text-gray-600 mb-4">
              Computer Science Major | Class of 2026
            </p>
            <button
              className="px-6 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
              style={{ backgroundColor: "#1A3D64" }}
              onClick={() => setShowForm(!showProfileForm)}
            >
              Edit Profile
            </button>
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
              <InfoRow label="Email" value="john.doe@university.edu" />
              <InfoRow label="Reg No" value="20240123" />
              <InfoRow label="Department" value="Computer Science" />
              <InfoRow label="Year" value="Junior" />
            </div>
          </div>
        </div>
      </div>

      {showProfileForm && <div>this is profile update form</div>}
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

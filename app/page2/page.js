"use client";

import { useState } from "react";
import { useProfile } from "../context/ProfileContext.js";
import { useRouter } from "next/navigation";
import Card from "../components/ProfileCard";

export default function Page2() {
  const { profile, setProfile } = useProfile();
  const [localProfile, setLocalProfile] = useState(profile);
  const router = useRouter();

  const handleChange = (e) => {
    setLocalProfile({ ...localProfile, [e.target.name]: e.target.value });
  };

  const back = () => router.push("/page1");
  const next = () => {
    setProfile(localProfile);
    router.push("/page3");
  };

  return (
    <Card>
      <h1 className="text-2xl font-bold mb-5 text-center">Edit Profile</h1>

      <div className="space-y-4">
        <input
          type="text"
          name="name"
          value={localProfile.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />

        <input
          type="email"
          name="email"
          value={localProfile.email}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />

        <textarea
          name="bio"
          value={localProfile.bio}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 h-24"
        />

        <div className="flex gap-3">
          <button
            onClick={back}
            className="w-1/2 bg-gray-300 text-black p-2 rounded-lg"
          >
            ← Back
          </button>

          <button
            onClick={next}
            className="w-1/2 bg-blue-600 text-white p-2 rounded-lg"
          >
            Finish →
          </button>
        </div>
      </div>
    </Card>
  );
}

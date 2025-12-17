"use client";

import { useState } from "react";
import { useProfile } from "../context/ProfileContext";
import { useRouter } from "next/navigation";
import Card from "../components/ProfileCard";

export default function Page1() {
  const { profile, setProfile } = useProfile();
  const [localProfile, setLocalProfile] = useState(profile);
  const router = useRouter();

  const handleChange = (e) => {
    setLocalProfile({ ...localProfile, [e.target.name]: e.target.value });
  };

  const next = () => {
    setProfile(localProfile);
    router.push("/page2");
  };

  return (
    <Card>
      <h1 className="text-2xl font-bold mb-5 text-center">Create Profile</h1>

      <div className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={localProfile.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={localProfile.email}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />

        <textarea
          name="bio"
          placeholder="Bio"
          value={localProfile.bio}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 h-24"
        />

        <button
          onClick={next}
          className="w-full bg-blue-600 text-white p-2 rounded-lg"
        >
          Next →
        </button>
      </div>
    </Card>
  );
}

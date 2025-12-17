"use client";

import { useProfile } from "../context/ProfileContext.js";
import { useRouter } from "next/navigation";
import Card from "../components/ProfileCard";

export default function Page3() {
  const { profile } = useProfile();
  const router = useRouter();

  return (
    <Card>
      <h1 className="text-2xl font-bold mb-5 text-center">Final Profile</h1>

      <p><strong>Name:</strong> {profile.name}</p>
      <p><strong>Email:</strong> {profile.email}</p>
      <p><strong>Bio:</strong> {profile.bio}</p>

      <button
        onClick={() => router.push("/page1")}
        className="w-full bg-blue-600 text-white p-2 rounded-lg mt-6"
      >
        Start Again
      </button>
    </Card>
  );
}

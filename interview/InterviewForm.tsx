"use client";
"use client";

import { useState } from "react";

export default function InterviewForm() {
  const [role, setRole] = useState("");
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);

    try {
      // Call your API route or server action
      const res = await fetch("/api/interviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role, topic }),
      });

      if (!res.ok) throw new Error("Failed to create interview");

      const data = await res.json();
      setSuccess(`✅ Interview created with ID: ${data.id}`);
      setRole("");
      setTopic("");
    } catch (err) {
      console.error("Error creating interview:", err);
      setSuccess("❌ Failed to create interview.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-4 border rounded-lg w-full max-w-md mx-auto"
    >
      <h2 className="text-xl font-semibold">Create a Mock Interview</h2>

      <div>
        <label className="block text-sm font-medium">Role</label>
        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border rounded p-2"
          placeholder="e.g., Software Engineer"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Topic</label>
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full border rounded p-2"
          placeholder="e.g., Data Structures"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white rounded p-2 hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Creating..." : "Start Interview"}
      </button>

      {success && <p className="text-sm mt-2">{success}</p>}
    </form>
  );
}

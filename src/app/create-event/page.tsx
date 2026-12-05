
"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateEvent() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const event = {
      title: formData.get("title"),
      description: formData.get("description"),
      type: formData.get("type"),
      image: formData.get("image"),
      location: formData.get("location"),
      date: new Date(formData.get("date") as string).toISOString(),
      creatorEmail: formData.get("email"),
    };

    try {
      const response = await fetch("https://kindora-server-57a4.onrender.com/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(event),
      });

      if (!response.ok) {
        throw new Error("Failed to create event");
      }

      setMessage("Event created successfully!");
      form.reset();

      setTimeout(() => {
        router.push("/upcoming-events");
      }, 1000);
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="border-b bg-white px-6 py-5">
        <div className="mx-auto flex max-w-7xl justify-between">
          <a href="/" className="text-2xl font-extrabold text-emerald-700">
            Kindora.
          </a>
          <a href="/upcoming-events" className="font-medium text-gray-600">
            Upcoming Events
          </a>
        </div>
      </nav>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-2xl rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
          <div className="mb-8">
            <p className="font-bold uppercase tracking-widest text-emerald-700">
              Make an impact
            </p>
            <h1 className="mt-3 text-3xl font-extrabold">
              Create an Event
            </h1>
            <p className="mt-2 text-gray-500">
              Bring your community together for a meaningful cause.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block font-semibold">Event Title</label>
              <input
                name="title"
                required
                maxLength={100}
                placeholder="Enter event title"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Description</label>
              <textarea
                name="description"
                required
                rows={4}
                placeholder="Describe your event..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Event Type</label>
              <select
                name="type"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              >
                <option value="">Select event type</option>
                <option value="Community Cleanup">Community Cleanup</option>
                <option value="Tree Plantation">Tree Plantation</option>
                <option value="Donation">Donation</option>
                <option value="Social Support">Social Support</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-semibold">Thumbnail Image URL</label>
              <input
                name="image"
                type="url"
                required
                placeholder="https://example.com/image.jpg"
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Location</label>
              <input
                name="location"
                required
                placeholder="Enter event location"
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Event Date</label>
              <input
                name="date"
                type="date"
                required
                min={new Date().toLocaleDateString("en-CA")}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Creator Email</label>
              <input
                name="email"
                type="email"
                required
                placeholder="your@email.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            {message && (
              <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-emerald-700 py-4 font-bold text-white transition hover:bg-emerald-800 disabled:opacity-50"
            >
              {loading ? "Creating Event..." : "Create Event"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

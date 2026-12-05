
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface EventData {
  _id: string;
  title: string;
  description: string;
  type: string;
  location: string;
  date: string;
  image: string;
}

export default function EventDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<EventData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://kindora-server-57a4.onrender.com/api/events/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Event not found");
        return res.json();
      })
      .then((data) => setEvent(data))
      .catch(() => setEvent(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="p-20 text-center">Loading event...</div>;
  }

  if (!event) {
    return <div className="p-20 text-center">Event not found.</div>;
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <Link href="/upcoming-events" className="text-emerald-700">
          ← Back to Events
        </Link>

        <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow">
          <img
            src={event.image}
            alt={event.title}
            className="h-80 w-full object-cover"
          />

          <div className="p-8">
            <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm text-emerald-700">
              {event.type}
            </span>

            <h1 className="mt-5 text-3xl font-bold text-gray-900">
              {event.title}
            </h1>

            <p className="mt-5 leading-8 text-gray-600">
              {event.description}
            </p>

            <div className="mt-8 space-y-3 text-gray-700">
              <p>📍 Location: {event.location}</p>
              <p>📅 Date: {new Date(event.date).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

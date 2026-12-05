
import Link from "next/link";

interface Event {
  _id: string;
  title: string;
  description: string;
  type: string;
  location: string;
  date: string;
  image: string;
}

async function getEvents(): Promise<Event[]> {
  try {
    const response = await fetch(
      "https://kindora-server-57a4.onrender.com/api/events",
      { cache: "no-store" }
    );

    if (!response.ok) return [];

    return response.json();
  } catch (error) {
    console.error("Failed to fetch events:", error);
    return [];
  }
}

export default async function UpcomingEventsPage() {
  const events = await getEvents();

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="font-semibold text-emerald-600">
            MAKE A DIFFERENCE
          </p>
          <h1 className="mt-3 text-4xl font-bold text-gray-900">
            Upcoming Events
          </h1>
          <p className="mt-4 text-gray-600">
            Discover opportunities to create positive change in your community.
          </p>
        </div>

        {events.length === 0 ? (
          <div className="rounded-xl bg-white p-12 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800">
              No upcoming events found
            </h2>
            <p className="mt-2 text-gray-500">
              Check back later for new community events.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
                    {event.type}
                  </span>

                  <h2 className="mt-4 text-xl font-bold text-gray-900">
                    {event.title}
                  </h2>

                  <p className="mt-2 text-gray-600">
                    {event.location}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    {new Date(event.date).toLocaleDateString()}
                  </p>

                  <Link
                    href={`/events/${event._id}`}
                    className="mt-5 inline-block rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
                  >
                    View Event
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

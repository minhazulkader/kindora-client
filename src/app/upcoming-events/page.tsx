
type Event = {
  _id: string;
  title: string;
  description: string;
  category?: string;
  type?: string;
  location: string;
  date: string;
  image?: string;
  thumbnail?: string;
};

async function getEvents(): Promise<Event[]> {
  try {
    const response = await fetch("http://localhost:5000/api/events", {
      cache: "no-store",
    });

    if (!response.ok) return [];

    return response.json();
  } catch (error) {
    console.error("Failed to load events:", error);
    return [];
  }
}

export default async function UpcomingEvents() {
  const events = await getEvents();

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="border-b bg-white px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="/" className="text-2xl font-extrabold text-emerald-700">
            Kindora.
          </a>
          <a href="/" className="font-medium text-gray-600 hover:text-emerald-700">
            Home
          </a>
        </div>
      </nav>

      <section className="bg-[#f1f8f3] px-6 py-16 text-center">
        <p className="font-bold uppercase tracking-widest text-emerald-700">
          Discover & Participate
        </p>
        <h1 className="mt-4 text-4xl font-extrabold text-gray-900 md:text-5xl">
          Upcoming Events
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-gray-600">
          Find meaningful opportunities and make a difference in your community.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore Events
          </h2>
          <span className="text-sm text-gray-500">
            {events.length} events found
          </span>
        </div>

        {events.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-20 text-center">
            <div className="text-5xl">🌱</div>
            <h3 className="mt-5 text-2xl font-bold text-gray-900">
              No Upcoming Events Yet
            </h3>
            <p className="mt-3 text-gray-500">
              Be the first to create an event and bring your community together.
            </p>
            <a
              href="/create-event"
              className="mt-7 inline-block rounded-lg bg-emerald-700 px-6 py-3 font-bold text-white"
            >
              Create an Event
            </a>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={event.image || event.thumbnail || "https://placehold.co/800x500?text=Kindora+Event"}
                  alt={event.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                    {event.category || event.type || "Community"}
                  </span>

                  <h3 className="mt-5 text-xl font-bold text-gray-900">
                    {event.title}
                  </h3>

                  <p className="mt-3 text-sm text-gray-500">
                    📍 {event.location}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    📅 {new Date(event.date).toLocaleDateString("en-GB")}
                  </p>

                  <a
                    href={`/events/${event._id}`}
                    className="mt-6 block rounded-lg bg-emerald-700 py-3 text-center font-bold text-white hover:bg-emerald-800"
                  >
                    View Event →
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

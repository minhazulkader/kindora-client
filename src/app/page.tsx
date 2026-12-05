
const events = [
  {
    title: "Community Cleanup",
    category: "Environment",
    location: "Dhanmondi, Dhaka",
    date: "December 15, 2026",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800",
  },
  {
    title: "Tree Plantation Drive",
    category: "Plantation",
    location: "Savar, Dhaka",
    date: "December 18, 2026",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800",
  },
  {
    title: "Winter Donation Drive",
    category: "Donation",
    location: "Mirpur, Dhaka",
    date: "December 22, 2026",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      <nav className="flex items-center justify-between border-b px-8 py-5">
        <a href="/" className="text-2xl font-extrabold text-emerald-700">
          Kindora.
        </a>
        <div className="flex items-center gap-6 text-sm font-medium">
          <a href="/" className="text-emerald-700">Home</a>
          <a href="/upcoming-events">Upcoming Events</a>
          <a href="/login">Login</a>
          <a href="/register" className="rounded-lg bg-emerald-700 px-5 py-3 text-white">
            Get Started
          </a>
        </div>
      </nav>

      <section className="bg-[#f1f8f3] px-8 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-emerald-700">
              Together for a better tomorrow
            </p>
            <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-6xl">
              Be the reason
              <br />
              <span className="text-emerald-700">someone smiles.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
              Discover meaningful community events, meet passionate people,
              and make a positive difference in your community.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/upcoming-events" className="rounded-lg bg-emerald-700 px-7 py-4 font-bold text-white">
                Explore Events →
              </a>
              <a href="/register" className="rounded-lg border border-gray-300 bg-white px-7 py-4 font-bold">
                Join Our Community
              </a>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=1000"
            alt="Community volunteers"
            className="h-[400px] w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-8 py-20">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-emerald-700">
            Make a difference
          </p>
          <h2 className="mt-3 text-4xl font-extrabold">
            Find Your Way to Make an Impact
          </h2>
          <p className="mt-4 text-gray-500">
            Every small action can create meaningful change.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["🌱", "Tree Plantation"],
            ["🧹", "Community Cleanup"],
            ["❤️", "Donation Drives"],
            ["🤝", "Social Support"],
          ].map(([icon, name]) => (
            <div key={name} className="rounded-2xl border border-gray-100 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <p className="text-3xl">{icon}</p>
              <h3 className="mt-4 text-lg font-bold">{name}</h3>
              <p className="mt-2 text-sm text-gray-500">
                Join others and contribute to a better community.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 px-8 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-bold uppercase tracking-widest text-emerald-700">
                Get involved
              </p>
              <h2 className="mt-3 text-4xl font-extrabold">
                Upcoming Events
              </h2>
              <p className="mt-3 text-gray-500">
                Explore opportunities and become part of the change.
              </p>
            </div>
            <a href="/upcoming-events" className="font-bold text-emerald-700">
              View All Events →
            </a>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {events.map((event) => (
              <article key={event.title} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-56 w-full object-cover"
                />
                <div className="p-6">
                  <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                    {event.category}
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{event.title}</h3>
                  <p className="mt-4 text-sm text-gray-500">
                    📍 {event.location}
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    📅 {event.date}
                  </p>
                  <a href="/upcoming-events" className="mt-6 block rounded-lg border border-emerald-700 py-3 text-center font-bold text-emerald-700 hover:bg-emerald-700 hover:text-white">
                    View Event →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-8 py-20">
        <div className="rounded-3xl bg-emerald-800 px-8 py-16 text-center text-white">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Your Community Needs You.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-emerald-100">
            Create an event, invite others, and turn good intentions into action.
          </p>
          <a href="/register" className="mt-8 inline-block rounded-lg bg-white px-7 py-4 font-bold text-emerald-800">
            Join Kindora →
          </a>
        </div>
      </section>

      <footer className="border-t px-8 py-8 text-center text-sm text-gray-500">
        © 2026 Kindora. Small Actions. Meaningful Changes.
      </footer>

    </main>
  );
}

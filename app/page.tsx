"use cache";
import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { IEvent } from "@/database";
import { cacheLife } from "next/cache";
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

// const Events = [
//   {
//     title: "event 1",
//     image: "/images/event1.png",
//     location: "location - 1",
//     slug: "slug - 1",
//     date: "Date - 1",
//     time: "Time - 1",
//   },
// ];

const page = async () => {
  // fetch events
  if (!BASE_URL) {
    throw new Error("BASE_URL environment variable is not defined");
  }

  cacheLife("hours");

  let events: IEvent[] = [];
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);
    let response: Response;

    try {
      response = await fetch(`${BASE_URL}/api/events`, {
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    events = Array.isArray(data.events) ? data.events : [];
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    console.error("Failed to fetch events:", error);

    // Report error to monitoring service (e.g., Sentry)
    if (typeof window === "undefined") {
      // Server-side: log for observability
      console.error("[ERROR] Events fetch failed in page component:", {
        error: errorMessage,
        timestamp: new Date().toISOString(),
      });
    }

    // Re-throw to let the caller handle the error state
    throw new Error(`Failed to load events: ${errorMessage}`);
  }

  return (
    <>
      <section>
        <h1 className="text-center">
          Eventrows - A Place Where Technology Meets Builders
        </h1>
        <p className="text-center mt-10">
          Hackathons, Meetups, Conferences - All People Engagement Just in One
          Place
        </p>
        <ExploreBtn />
        <div className="mt-20 space-y-7">
          <h3>Featured Events</h3>
        </div>

        <ol className="events">
          {events &&
            events.length > 0 &&
            events.map((e: IEvent) => (
              <li key={String(e._id)}>
                <EventCard {...e} />
              </li>
            ))}
        </ol>
      </section>
    </>
  );
};

export default page;

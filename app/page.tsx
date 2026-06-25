"use cache";
import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { Event, IEvent } from "@/database";
import connectDB from "@/lib/mongodb";
import { cacheLife } from "next/cache";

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
  cacheLife("hours");

  let events: IEvent[] = [];
  try {
    await connectDB();
    events = await Event.find().sort({ createdAt: -1 }).lean<IEvent[]>();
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

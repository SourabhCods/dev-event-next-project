import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "@/lib/constants";

const Events = [
  {
    title: "event 1",
    image: "/images/event1.png",
    location: "location - 1",
    slug: "slug - 1",
    date: "Date - 1",
    time: "Time - 1",
  },
];

const page = () => {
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
          {events.map((e) => (
            <li key={e.title}>
              <EventCard {...e} />
            </li>
          ))}
        </ol>
      </section>
    </>
  );
};

export default page;

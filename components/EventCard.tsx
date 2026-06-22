import Link from "next/link";
import Image from "next/image";
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

interface Event {
  slug: string;
  title: string;
  image: string;
  location: string;
  date: string;
  time: string;
}

const EventCard = ({ slug, title, image, location, date, time }: Event) => {
  return (
    <Link href={`/events/${slug}/`} id="event-card">
      {/* event image */}
      <Image
        src={image}
        alt={title}
        width={410}
        height={300}
        className="poster"
      />
      {/* location box */}
      <div className="flex flex-row gap-2">
        <Image
          src={"/icons/pin.svg"}
          alt="location"
          width={14}
          height={14}
        ></Image>
        <p>{location}</p>
      </div>

      <p className="title">{title}</p>

      {/* // date and time box */}
      <div className="datetime">
        {/* // date */}
        <div>
          <Image
            src={`/icons/calendar.svg`}
            alt="date"
            width={14}
            height={14}
          ></Image>
          <p>{date}</p>
        </div>
        {/* // time */}
        <div>
          <Image
            src={`/icons/clock.svg`}
            alt="time"
            width={14}
            height={14}
          ></Image>
          <p>{time}</p>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;

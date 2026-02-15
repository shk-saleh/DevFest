import Image from "next/image";
import ExploreBtn from "./components/ExploreBtn";
import EventCard from "./components/EventCard";
import { IEvent } from "@/database/event.model";
import { cacheLife } from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

if (!BASE_URL) {
  throw new Error("NEXT_PUBLIC_BASE_URL environment variable is not set");
}

export default async function Home() {

  let events: IEvent[] = [];
  
  try {
    const response = await fetch(`${BASE_URL}/api/events`, { next: { revalidate: 3600 } });
    if (!response.ok) {
      console.error(`Failed to fetch events: ${response.status}`);
    } else {
      const data = await response.json();
      events = data.events ?? [];
    }
  } catch (error) {
    console.error("Error fetching events:", error);
  }

  return (
    <section className="py-12" >

      <h1 className="text-center mb-6 leading-18">The Hub for Every Dev <br /> Event You Can't Miss </h1>
      <p className="text-center">Hackethon, Meetup and Conferences all in one place!</p>
      <ExploreBtn/>
      <div className="mt-10">

        <h2 className="text-xl mt-20 mb-6 font-semibold">Featured events</h2>
        
        <div className="events grid grid-cols-3">
          { events && events.length > 0 && events.map((event: IEvent) => (
              <EventCard key={event.title} {...event} />
          )) }
        </div>

      </div>

    </section>
  );
}

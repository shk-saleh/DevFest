import Image from "next/image";
import ExploreBtn from "./components/ExploreBtn";
import EventCard from "./components/EventCard";
import { events } from "./lib/constants";
import Navbar from "./components/Navbar";


export default function Home() {
  return (
    <section className="py-12" >

      <h1 className="text-center mb-6 leading-18">The Hub for Every Dev <br /> Event You Can't Miss </h1>
      <p className="text-center">Hackethon, Meetup and Conferences all in one place!</p>
      <ExploreBtn/>

      <div className="mt-10">

        <h2 className="text-xl mt-20 mb-6 font-semibold">Featured events</h2>
        
        <div className="events grid grid-cols-3">
          { events.map((event) => (
              <EventCard key={event.title} {...event} />
          )) }
        </div>

      </div>

    </section>
  );
}

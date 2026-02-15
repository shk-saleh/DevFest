import Image from "next/image";
import { notFound } from "next/navigation";
import EventForm from "@/app/components/EventForm";
import { Calendar, Clock, LucideIcon, Pin, ScreenShare, User } from "lucide-react";
import { IEvent } from "@/database/event.model";
import { getSimilarEvents } from "@/lib/actions/event.actions";
import EventCard from "@/app/components/EventCard";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

if (!BASE_URL) {
  throw new Error("NEXT_PUBLIC_BASE_URL environment variable is not defined");
}

const EventDetailItem = ({icon: Icon, label} : {icon: LucideIcon; label: string}) =>{
    return(
        <div className="flex items-center gap-2">
            <Icon className="w-4 h-4 text-gray-500" />
            <p>{label}</p>
        </div>
    )
}

const EventAgenda = ({ agendaItems } : { agendaItems: string[] }) => {
    return(
        <div className="agenda">
            <h2>Agenda</h2>
            <ul>
                {agendaItems.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </div>
    )
}

const EventTag = ({ tags } : { tags: string[] }) => {
    return(
        <div className="flex gap-1.5 flex-wrap">
            {tags.map((tag) => (
                <div className="pill" key={tag}>{tag}</div>
            ))}    
        </div>
    )
}

const EventDetailPage = async ({ params } : { params: Promise<{slug : string}> }) => {
   
    const { slug } = await params;

    let event: (IEvent & { _id: string }) | null = null;

    try {
        const response = await fetch(`${BASE_URL}/api/events/${slug}`, { next: { revalidate: 60 } });

        if (!response.ok) {
            if (response.status === 404) {
                return notFound();
            }
            throw new Error("Failed to fetch event");
        }

        const data = await response.json();
        event = data.event ?? null;
    } catch (e) {
        console.error("Event fetch failed", e);
    }

    if (!event) return notFound();

    const { description, image, overview, date, time, location: eventLocation, mode, audience, agenda, organizer, tags, _id } = event;

    let bookings = 10;

    const similarEvents: IEvent[] = await getSimilarEvents(slug);

    return (
        <section id='event'>
            <div className="header">
                <h1>Event Description</h1>
                <p className="mt-2">{description}</p>
            </div>

            {/* Details */}
            <div className="details">

                {/* left side */}
                <div className="content">
                    <Image src={image} alt="event" width={800} height={800} className="banner" />

                    <section className="flex-col-gap-2">
                        <h2>Overview</h2>
                        <p>{overview}</p>
                    </section>

                    <section className="flex-col-gap-2">
                        <h2>Event Details</h2>
                        <EventDetailItem icon={Calendar} label={date} />
                        <EventDetailItem icon={Clock} label={time} />
                        <EventDetailItem icon={Pin} label={eventLocation} />
                        <EventDetailItem icon={ScreenShare} label={mode} />
                        <EventDetailItem icon={User} label={audience} />
                    </section>

                    {agenda?.[0] && <EventAgenda agendaItems={agenda} />}

                    <section className="flex-col-gap-2">
                        <h2>About the Organizer</h2>
                        <p>{organizer}</p>
                    </section>

                    {tags?.[0] && <EventTag tags={tags} />}

                </div>


                {/* right side */}

                <aside className="booking">
                    <div className="signup-card">
                        <h2>Book your Spot</h2>
                        {bookings > 0 ? (
                            <p className="text-sm">Join {bookings} people who booked their spot!</p>
                        ) : (
                            <p className="text-sm">Be the first to book your slot!</p>
                        )}
                        <EventForm eventId={_id} />
                    </div>
                </aside>

            </div>

            <div className="flex flex-col items-start gap-10 py-20">
                <h2>Similar Event</h2>
                <div className="events">
                    { similarEvents.length > 0  && similarEvents.map((similarEvent: IEvent) => (
                        <EventCard key={similarEvent.title} {...similarEvent} />
                    ))}
                </div>
            </div>

        </section>
    )
}



export default EventDetailPage
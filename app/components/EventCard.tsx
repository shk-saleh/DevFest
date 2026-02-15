import { Calendar1, Clock, LocateIcon, Pin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Props {
    title: string,
    image: string,
    slug: string,
    location: string,
    date: string,
    time: string
}


const EventCard = ({title, slug,  image, location, date, time} : Props) => {
  return (
    <Link href={`/event/${slug}`} id="event-card" className="bg-black border border-gray-900 rounded-xl p-4">
        <Image src={image} alt={title} className="rounded-xl mb-2" width={450} height={350} />
        <div className="flex gap-1 items-center"><Pin className="w-4 h-4"/> <p className="text-sm font-light">{location}</p></div>
        <p className="title ">{title}</p>
        <div className="flex gap-2 text-sm font-light">
            <div className="flex gap-1 items-center"> <Calendar1 className="w-4 h-4"/> <p>{date}</p> </div> |  <div className="flex gap-1 items-center"> <Clock className="w-4 h-4"/> <p>{time}</p> </div>
        </div>
    </Link>
  )
}

export default EventCard
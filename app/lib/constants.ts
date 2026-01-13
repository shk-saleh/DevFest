export interface EventProps {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
  }
  
  export const events: EventProps[] = [
    {
      title: "GrayHat Hackathon 2025",
      image: "/images/event1.png",
      slug: "grayhat-hackathon-2025",
      location: "FAST-NUCES, Islamabad",
      date: "March 15, 2025",
      time: "10:00 AM – 8:00 PM",
    },
    {
      title: "WebCraft Showdown",
      image: "/images/event2.png",
      slug: "webcraft-showdown",
      location: "LUMS, Lahore",
      date: "April 3, 2025",
      time: "11:00 AM – 6:00 PM",
    },
    {
      title: "DevFest Islamabad",
      image: "/images/event3.png",
      slug: "devfest-islamabad",
      location: "NADRA Auditorium, Islamabad",
      date: "May 20, 2025",
      time: "9:00 AM – 5:00 PM",
    },
    {
      title: "AI & ML Innovation Summit",
      image: "/images/event4.png",
      slug: "ai-ml-innovation-summit",
      location: "Arfa Software Technology Park, Lahore",
      date: "June 8, 2025",
      time: "10:30 AM – 4:30 PM",
    },
    {
      title: "Startup Pitch Night",
      image: "/images/event1.png",
      slug: "startup-pitch-night",
      location: "National Incubation Center, Karachi",
      date: "July 12, 2025",
      time: "5:00 PM – 9:00 PM",
    },
    {
      title: "Cyber Security Bootcamp",
      image: "/images/event2.png",
      slug: "cyber-security-bootcamp",
      location: "COMSATS University, Abbottabad",
      date: "August 2, 2025",
      time: "9:30 AM – 3:30 PM",
    },
  ];
  
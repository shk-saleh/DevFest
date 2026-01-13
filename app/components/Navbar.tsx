import { Coffee } from "lucide-react"
import Link from "next/link"

const Navbar = () => {
  return (
    <header>
        <nav>
            <Link href="/" className="logo">
                <Coffee className="text-[#94eaff]"/>
                <p> DevEvents </p>
            </Link>
            <ul className="list-none">
                <li>Home</li>
                <li>Events</li> 
                <li>Create Event</li>
            </ul>
        </nav>
    </header>
)
}

export default Navbar
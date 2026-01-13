'use Client'
import { ArrowDown } from 'lucide-react';

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mx-auto mt-6 space-x-2" >
        <a href="#events">Explore Events</a>
        <ArrowDown />
    </button>
  )
}

export default ExploreBtn
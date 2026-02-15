'use client'

import { bookEvent } from "@/lib/actions/booking.actions";
import posthog from "posthog-js";
import { useState } from "react"

const EventForm = ({eventId} : {eventId: string}) => {

    const[email, setEmail] = useState('');
    const[submitted, setSubmitted] = useState(false);
    
    const handleSubmit = async (e: React.FormEvent) => {
        
        e.preventDefault();
        
        const { success } = await bookEvent({eventId, email})

        if(success){
            setSubmitted(true);
            console.log("Event booked!")
            posthog.capture("event_booked", {eventId, email});
        } 
        else{
            console.error("Event booking failed");
            posthog.captureException(success);
        }
        
    }
 
    return(
        <div id="book-event"> 
            {
                submitted ? (
                    <p className="text-sm">Thanks for signing up!</p>
                ):(
                    <form onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email">Email Adress</label>
                            <input type="email" id="email" placeholder="Enter your email adress" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <button type="submit">Book now</button>
                    </form>
                )
            }
        </div>
    )
}
  
export default EventForm
'use client'

import { useState } from "react"

const EventForm = () => {

    const[email, setEmail] = useState('');
    const[submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        setTimeout(() => {
            setSubmitted(true);
        }, 1000);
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
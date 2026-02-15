"use server"

import { Booking } from "@/database";
import { connectDB } from "../mongodb";

export const bookEvent = async ({ eventId, email } : { eventId: string, email: string }) => {

    try {

        await connectDB();

        await Booking.create({eventId, email});

        return { success:  true }
        
    } catch (e) {
        console.error( "Booking has failed" , e);
        return {success: false, error: e}
    }

}
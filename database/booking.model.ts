import mongoose, { Schema, Model, Document, Types } from "mongoose";
import { Event } from "./event.model";

/**
 * Booking document interface
 */
export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Email validation regex
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Booking schema
 */
const BookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: (value: string) => EMAIL_REGEX.test(value),
        message: "Invalid email address",
      },
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Pre-save hook:
 * - Ensure referenced event exists
 */
BookingSchema.pre<IBooking>("save", async function () {
    const exists = await Event.exists({ _id: this.eventId });
  
    if (!exists) {
      throw new Error("Referenced event does not exist");
    }
  });
  

export const Booking: Model<IBooking> =
  mongoose.models.Booking ||
  mongoose.model<IBooking>("Booking", BookingSchema);

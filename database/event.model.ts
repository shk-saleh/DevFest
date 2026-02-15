import mongoose, { Schema, Model, Document } from "mongoose";

/**
 * Event document interface
 */
export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: "online" | "offline" | "hybrid";
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Helper to generate URL-friendly slugs
 */
const generateSlug = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/**
 * Event schema
 */
const EventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    description: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    venue: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    mode: {
      type: String,
      enum: ["online", "offline", "hybrid"],
      required: true,
    },
    audience: { type: String, required: true, trim: true },
    agenda: {
      type: [String],
      required: true,
      validate: (v: string[]) => v.length > 0,
    },
    organizer: { type: String, required: true, trim: true },
    tags: {
      type: [String],
      required: true,
      validate: (v: string[]) => v.length > 0,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Pre-save hook (before saving each event to DB it make these actions):
 * - Generate slug only when title changes
 * - Normalize date to ISO format
 * - Normalize time to HH:mm
 * - Ensure required fields are not empty
 */
EventSchema.pre<IEvent>("save", function () {
    // Regenerate slug only if title changes
    if (this.isModified("title")) {
      this.slug = generateSlug(this.title);
    }
  
    // Normalize & validate date only when modified
    if (this.isModified("date")) {
      const parsedDate = new Date(this.date);
      if (isNaN(parsedDate.getTime())) {
        throw new Error("Invalid date format");
      }
      this.date = parsedDate.toISOString().split("T")[0]; // Store as YYYY-MM-DD
    }
  
    // Validate time format (HH:mm)
    const timeMatch = this.time.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
    if (!timeMatch) {
      throw new Error("Time must be in HH:mm format");
    }
  });
  

/**
 * Unique index on slug for fast lookups
 */
EventSchema.index({ slug: 1 }, { unique: true });

export const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>("Event", EventSchema);
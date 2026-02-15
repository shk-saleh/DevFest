import { Event } from "@/database/event.model";
import { connectDB } from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    await connectDB();

    const { slug } = await params;

    const event = await Event.findOne({ slug });

    if (!event) {
      return NextResponse.json({ message: "Event not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Event fetched successfully!", event }, { status: 200 });

  } catch (e) {
    console.error(e);
    return NextResponse.json({ message: "Event fetching failed!", error: e }, { status: 500 });
  }
}
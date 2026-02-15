import { Event } from "@/database/event.model";
import { connectDB } from "@/lib/mongodb";
import { error } from "console";
import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";


export async function POST (req : NextRequest) {

    try {

        await connectDB();
        
        const formData = await req.formData();        // here we use formdata not the req.body

        let event;      // we do not recieve data in normal obj so we convert that or normalize that first before adding in DB

        try {
           event = Object.fromEntries(formData.entries());
        } catch (e) {
            return NextResponse.json({message: "Invalid JSON data format!"}, {status: 400 });
        }


        let tags = JSON.parse(formData.get('tags') as string);
        let agenda = JSON.parse(formData.get('agenda') as string);

        const file = formData.get('image') as File;

        if(!file) return NextResponse.json({message: "Image file is missing!"}, { status: 400 } );
         
        const ArrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(ArrayBuffer);

        const uploadResult = await new Promise<string>((resolve, reject) => {
            cloudinary.uploader.upload_stream({ folder: "events" }, (error, result) => {
                if (error || !result) {
                  return reject(error);
                }
                resolve(result.secure_url);
              }).end(buffer);
        });

        event.image = uploadResult;     // now the cloundinary image link will store in DB 

        const createdEvent = await Event.create({ ...event, tags: tags, agenda: agenda });

        return NextResponse.json({message: "Event Created Successfully",  event: createdEvent}, { status: 201 } );


    } catch (e) {
        console.error(e);
        return NextResponse.json({message: "Failed to add event!", error: e instanceof Error ? e.message : "Unknown"}, { status: 500 });
    }
}

export async function GET () {

    try {

        await connectDB();

        const events = await Event.find().sort({ createdAt: -1 });

        return NextResponse.json({message: "Event Fetched Successfully!", events: events}, {status: 200} )


    } catch (e) {
        return NextResponse.json({message: "Event fetching failed!", error: e}, {status: 500} )
    }

}
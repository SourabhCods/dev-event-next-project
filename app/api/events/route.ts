import { Event } from "@/database";
import connectDB from "@/lib/mongodb";
import { v2 as cloudinary } from "cloudinary";
import { NextRequest, NextResponse } from "next/server";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const formData = await req.formData();

    // Extract and validate the image file
    const imageFile = formData.get("image");
    let imageUrl = "";

    // Validate that imageFile is a File instance
    if (imageFile !== null && !(imageFile instanceof File)) {
      return NextResponse.json(
        { message: "Invalid image file format" },
        { status: 400 },
      );
    }

    const tagsValue = formData.get("tags");
    const agendaValue = formData.get("agenda");
    let tags: string[];
    let agenda: string[];

    try {
      if (typeof tagsValue !== "string" || typeof agendaValue !== "string") {
        throw new Error("Tags and agenda must be JSON strings");
      }

      tags = JSON.parse(tagsValue);
      agenda = JSON.parse(agendaValue);

      if (
        !Array.isArray(tags) ||
        !tags.every((tag) => typeof tag === "string") ||
        !Array.isArray(agenda) ||
        !agenda.every((item) => typeof item === "string")
      ) {
        throw new Error("Tags and agenda must be arrays of strings");
      }
    } catch (error) {
      return NextResponse.json(
        {
          message: "Invalid tags or agenda",
          error: error instanceof Error ? error.message : "Malformed JSON",
        },
        { status: 400 },
      );
    }

    // Upload to Cloudinary if image exists
    if (imageFile) {
      if (!imageFile.type.startsWith("image/")) {
        return NextResponse.json(
          { message: "The uploaded file must be an image" },
          { status: 400 },
        );
      }

      if (imageFile.size > MAX_IMAGE_SIZE) {
        return NextResponse.json(
          { message: "The image must be 5 MB or smaller" },
          { status: 400 },
        );
      }

      const bytes = await imageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadResponse = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            { resource_type: "image", folder: "DevEvent" },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            },
          )
          .end(buffer);
      });

      imageUrl = (uploadResponse as { secure_url: string }).secure_url;
    }

    // Convert form data to object, filtering out the raw File
    const entries = Array.from(formData.entries()).filter(
      ([key]) => key !== "image",
    );
    const event = Object.fromEntries(entries);
    if (imageUrl) {
      event.image = imageUrl;
    }

    const createdEvent = await Event.create({
      ...event,
      tags: tags,
      agenda: agenda,
    }); // will pass spread properties of the event

    return NextResponse.json(
      { message: "Event created successfully", event: createdEvent },
      { status: 201 },
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      {
        message: "Event creation failed",
        error: e instanceof Error ? e.message : "Unknown",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const events = await Event.find().sort({ createdAt: -1 });
    return NextResponse.json(
      { message: "Events fetched successfully", events },
      { status: 200 },
    );
  } catch (e) {
    return NextResponse.json(
      { message: "Event fetching failed", error: e },
      { status: 500 },
    );
  }
}

// how do we get a single individual event card ny using slug

import { Event } from "@/database";
import connectDB from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";

// Ensure 'request' is the first argument
export const GET = async (
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) => {
  try {
    await connectDB();
    const { slug } = await params;

    const event = await Event.findOne({
      slug: slug,
    });

    if (!event) {
      return NextResponse.json({ msg: "Event not found" }, { status: 404 });
    }

    return NextResponse.json({ msg: "Event Retrieval Successful", event });
  } catch (error) {
    console.error("Error fetching event:", error);
    return NextResponse.json(
      {
        msg: "Error retrieving event",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
};

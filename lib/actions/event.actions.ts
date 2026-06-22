"use server";

import { Booking, Event } from "@/database";
import connectDB from "../mongodb";

// implementing a function which will return similar events by slug

export const getSimilarEventsBySlug = async (slug: string) => {
  try {
    await connectDB();
    const event = await Event.findOne({ slug });
    if (!event) {
      return [];
    }
    return await Event.find({
      _id: { $ne: event._id },
      tags: { $in: event.tags },
    }).lean();
  } catch (error) {
    console.error("Failed to fetch similar events:", error);
    return [];
  }
};

export const createBooking = async (eventId: string, email: string) => {
  try {
    await connectDB();
    await Booking.create({ eventId, email });
    return { success: true as const };
  } catch (error) {
    console.error("Failed to create booking:", error);
    return {
      success: false as const,
      error: "Unable to complete the booking. Please try again.",
    };
  }
};

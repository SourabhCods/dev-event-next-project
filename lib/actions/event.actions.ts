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

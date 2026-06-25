"use server";

import { Booking, Event } from "@/database";
import connectDB from "../mongodb";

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

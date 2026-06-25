"use client";

import { useState, FormEvent } from "react";
import { createBooking } from "@/lib/actions/booking.actions";
import posthog from "posthog-js";

const BookEvent = ({ eventId }: { eventId: string }) => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleOnSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const result = await createBooking(eventId, email);
    if (result.success) {
      setSubmitted(true);
      posthog.capture("event_booked", { eventId, email });
    } else {
      setError(result.error);
      posthog.captureException(result.error);
    }
  };

  return (
    <div id="book-event">
      {submitted ? (
        <p className="text-sm">
          Thanks for your registration. Looking forward to your presence.
        </p>
      ) : (
        <form onSubmit={handleOnSubmit}>
          <div>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
            />
          </div>

          <button type="submit" className="button-submit">
            Book Your Spot
          </button>
          {error && <p className="text-sm">{error}</p>}
        </form>
      )}
    </div>
  );
};
export default BookEvent;

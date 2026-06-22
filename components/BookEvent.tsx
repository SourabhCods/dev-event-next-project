"use client";

import { useState, FormEvent } from "react";

const BookEvent = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleOnSubmit = (e: FormEvent) => {
    e.preventDefault();

    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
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
        </form>
      )}
    </div>
  );
};
export default BookEvent;

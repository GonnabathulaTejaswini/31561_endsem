import React, { useCallback, useState } from "react";
import BookButton from "./BookButton";

function EventBooking() {
  const [count, setCount] = useState(0);

  console.log("Parent Component Rendered");

  // Memoized handler using useCallback
  const handleBookEvent = useCallback(() => {
    console.log("Event Booked Successfully!");
  }, []);

  return (
    <div>
      <h2>Event Booking Portal</h2>

      <p>Button clicked: {count} times</p>

      <button onClick={() => setCount(count + 1)}>Re-render Parent</button>

      <br /><br />

      {/* Passing memoized function to child */}
      <BookButton onBook={handleBookEvent} />
    </div>
  );
}

export default EventBooking;

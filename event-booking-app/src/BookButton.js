import React from "react";

function BookButton({ onBook }) {
  console.log("Child Component Rendered");

  return (
    <button onClick={onBook}>Book Event</button>
  );
}

export default React.memo(BookButton);

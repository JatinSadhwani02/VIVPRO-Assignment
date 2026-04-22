import React from "react";

function Rating({ value, index, refresh }) {

  const handleRate = async (rating) => {
    await fetch(
      `${process.env.REACT_APP_API_URL}/songs/rate?index=${index}&rating=${rating}`,
      {
        method: "POST",
      }
    );

    refresh();
  };

  return (
    <div>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => handleRate(star)}
          style={{
            cursor: "pointer",
            color: star <= value ? "gold" : "gray",
            fontSize: "18px"
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default Rating;
import React from "react";
import "./StarryBackground.css";

function StarryBackground() {
  const shootingStars = Array.from({ length: 10 });
  return (
    <div className="stars">
      <div className="twinkle"></div>
      {shootingStars.map((_, i) => (
        <div key={i} className="shooting-star"></div>
      ))}
    </div>
  );
}

export default StarryBackground;

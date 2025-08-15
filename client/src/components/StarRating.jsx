import React from "react";
import { assets } from "../assets/assets";

const StarRating = ({ rating = 4 }) => {
  return (
    <div className="flex items-center gap-1 ">
      {Array(5)
        .fill(0)
        .map((_, index) => (
          <img
            alt="star"
            className="w-4.5 h-4.5"
            src={
              rating > index ? assets.starIconFilled : assets.starIconOutlined
            }
            key={index}
          />
        ))}
    </div>
  );
};

export default StarRating;

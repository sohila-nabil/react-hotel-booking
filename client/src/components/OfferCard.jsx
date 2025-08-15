import React from "react";
import { assets } from "../assets/assets";

const OfferCard = ({ offer }) => {
  return (
    <div
      style={{ backgroundImage: `url(${offer.image})` }}
      className=" group relative flex flex-col items-start justify-between gap-1 pt-12 md:pt-18 px-4 rounded-xl text-white bg-no-repeat bg-cover bg-center"
    >
      <p className="px-3 py-1 absolute top-4 left-4 text-xs bg-white text-gray-800 font-medium rounded-full">
        {offer.priceOff}% OFF
      </p>
      <div>
        <p className="font-playfair font-medium text-2xl">{offer.title}</p>
        <p>{offer.description}</p>
        <p className=" text-xs text-white/70 mt-3">Expires {offer.expiryDate}</p>
      </div>
      <button className="flex items-center gap-2 font-medium cursor-pointer mt-4 mb-5">
        View Offer
        <img
          src={assets.arrowIcon}
          alt="arrowIcon"
          className="invert group-hover:translate-x-1 transition-all"
        />
      </button>
    </div>
  );
};

export default OfferCard;

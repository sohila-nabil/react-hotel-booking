import React from "react";
import Title from "./Title";
import { useNavigate } from "react-router-dom";
import { assets, exclusiveOffers } from "../assets/assets";
import OfferCard from "./OfferCard";

const ExclusiveOffers = () => {
  const navigate = useNavigate();
  return (
    <div className=" flex flex-col items-center px-6 md:px-16 lg:px-20 xl:px-32 pt-20 pb-30">
      <div className="flex flex-col md:flex-row items-center justify-between w-full">
        <Title
          title="Exclusive Offers"
          subTitle="Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories."
          align="left"
        />
        <button
          onClick={() => {
            navigate("/"), scrollTo(0, 0);
          }}
          className="group flex items-center gap-2 font-medium cursor-pointer max-md:mt-12"
        >
          <img
            src={assets.arrowIcon}
            alt="arrowIcon"
            className=" group-hover:translate-x-1 transition-all"
          />
          View All Offers
        </button>
      </div>

      <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {exclusiveOffers.map((offer) => {
          return <OfferCard offer={offer} key={offer._id} />;
        })}
      </div>
    </div>
  );
};

export default ExclusiveOffers;

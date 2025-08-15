import React from "react";
import { assets, facilityIcons, roomsDummyData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import StarRating from "../components/StarRating";

const CheckBox = ({ label, value, selected = false, onChange = () => {} }) => (
  <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
    <input
      type="checkbox"
      value={value}
      checked={selected}
      onChange={(e) => onChange(value, e.target.checked)}
    />
    <span className="font-light select-none">{label}</span>
  </label>
);

const RadioButton = ({
  label,
  value,
  selected = false,
  onChange = () => {},
}) => (
  <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
    <input
      type="radio"
      name="sortOptions"
      value={value}
      checked={selected}
      onChange={() => onChange(value)}
    />
    <span className="font-light select-none">{label}</span>
  </label>
);

const AllRooms = () => {
  const navigate = useNavigate();
  // const [showFilters, setShowFilters] = React.useState(false);
  const [selectedRoomTypes, setSelectedRoomTypes] = React.useState([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = React.useState([]);
  const [selectedSort, setSelectedSort] = React.useState("");

  const roomTypes = ["Single Bed", "Double Bed", "Luxury Room", "Family Suite"];
  const priceRanges = [
    { label: "$0 - $50", value: "0-50" },
    { label: "$500 - $1000", value: "500-1000" },
    { label: "$1000 - $2000", value: "1000-2000" },
    { label: "$2000 - $3000", value: "2000-3000" },
    { label: "$401+", value: "401+" },
  ];
  const sortOptions = [
    { label: "Price: Low to High", value: "priceLowToHigh" },
    { label: "Price: High to Low", value: "priceHighToLow" },
    { label: "Rating: High to Low", value: "ratingHighToLow" },
  ];

  const filteredRooms = roomsDummyData
    .filter((room) => {
      if (
        selectedRoomTypes.length > 0 &&
        !selectedRoomTypes.includes(room.roomType)
      ) {
        return false;
      }
      if (selectedPriceRanges.length > 0) {
        const match = selectedPriceRanges.some((range) => {
          const [min, max] = range.split("-").map(Number);
          if (range === "401+") return room.pricePerNight >= 401;
          return room.pricePerNight >= min && room.pricePerNight <= max;
        });
        if (!match) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (selectedSort === "priceLowToHigh") {
        return a.pricePerNight - b.pricePerNight;
      } else if (selectedSort === "priceHighToLow") {
        return b.pricePerNight - a.pricePerNight;
      } else if (selectedSort === "ratingHighToLow") {
        return b.hotel.rating - a.hotel.rating;
      }
      return 0;
    });

  const clearFilters = () => {
    setSelectedRoomTypes([]);
    setSelectedPriceRanges([]);
    setSelectedSort("");
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row items-start justify-between pt-28 md:pt-35 px-4 md:px-16 lg:px-20 xl:px-32 ">
      <div>
        <div className="flex flex-col items-start text-left">
          <h1 className="font-playfair text-4xl md:text-[40px]">Hotel Rooms</h1>
          <p className="text-sm md:text-base text-gray-500/90 mt-2 max-w-174">
            Take advantage of our limited-time offers and special packages.
          </p>
        </div>
        {filteredRooms.map((room) => (
          <div
            key={room._id}
            className="flex flex-col md:flex-row items-start py-10 gap-6 border-b border-gray-300 last:pb-30 last:border-0"
          >
            <img
              onClick={() => navigate(`/rooms/${room._id}`)}
              src={room.images[0]}
              alt="room"
              className="max-h-65 md:w-1/2 rounded-xl shadow-lg object-cover cursor-pointer"
            />
            <div className="md:w-1/2 flex flex-col gap-2">
              <p className="text-gray-500">{room.hotel.city}</p>
              <p className="text-gray-800 text-3xl font-playfair cursor-pointer">
                {room.hotel.name}
              </p>
              <div className="flex items-end">
                <StarRating />
                <p className="ml-2 mb-0">+200 Reviews</p>
              </div>
              <div className="flex items-center gap-1 text-gray-500 mt-2 text-sm">
                <img src={assets.locationIcon} alt="locationIcon" />
                <span>{room.hotel.address}</span>
              </div>
              <div className="flex flex-wrap items-center mt-3 mb-6 gap-4">
                {room.amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]/70"
                  >
                    <img
                      src={facilityIcons[amenity]}
                      alt="amenityIcon"
                      className="w-5 h-5"
                    />
                    <span className="text-xs">{amenity}</span>
                  </div>
                ))}
              </div>
              <p className="text-xl font-medium text-gray-700">
                ${room.pricePerNight} <span className="text-sm">/ night</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Panel */}
      <div className="bg-white w-80 border border-gray-300 text-gray-600 max-lg:mb-8 min-lg:mt-16">
        <div className="flex items-center justify-between px-5 py-2.5 border-b border-gray-300">
          <p className="text-base font-medium text-gray-800">FILTERS</p>
          <span
            onClick={clearFilters}
            className="text-xs cursor-pointer text-blue-600"
          >
            Clear
          </span>
        </div>

        <div className="px-5 pt-5">
          <p className="font-medium text-gray-800 pb-2">Popular filters</p>
          {roomTypes.map((type, index) => (
            <CheckBox
              key={index}
              label={type}
              value={type}
              selected={selectedRoomTypes.includes(type)}
              onChange={(value, checked) =>
                setSelectedRoomTypes((prev) =>
                  checked ? [...prev, value] : prev.filter((v) => v !== value)
                )
              }
            />
          ))}
        </div>

        <div className="px-5 pt-5">
          <p className="font-medium text-gray-800 pb-2">Price Range</p>
          {priceRanges.map((range, index) => (
            <CheckBox
              key={index}
              label={range.label}
              value={range.value}
              selected={selectedPriceRanges.includes(range.value)}
              onChange={(value, checked) =>
                setSelectedPriceRanges((prev) =>
                  checked ? [...prev, value] : prev.filter((v) => v !== value)
                )
              }
            />
          ))}
        </div>

        <div className="px-5 pt-5 pb-5">
          <p className="font-medium text-gray-800 pb-2">Sort By</p>
          {sortOptions.map((option, index) => (
            <RadioButton
              key={index}
              label={option.label}
              value={option.value}
              selected={selectedSort === option.value}
              onChange={(value) => setSelectedSort(value)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllRooms;

import { useState } from "react";
import { assets, cities } from "../assets/assets";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted with data:", formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white text-gray-500 rounded-lg px-6 py-4  flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto"
    >
      <div>
        <div className="flex items-center gap-2">
          <img src={assets.calenderIcon} alt="calenderIcon" className=" h-4" />
          <label htmlFor="destination">Destination</label>
        </div>
        <input
          list="destinations"
          id="destination"
          type="text"
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
          placeholder="Type here"
          required
          onChange={handleChange}
          value={formData.destination}
        />
        <datalist id="destinations">
          {cities.map((city, index) => (
            <option key={index} value={city} />
          ))}
          <option value="New York" />
        </datalist>
      </div>

      <div>
        <div className="flex items-center gap-2">
          <img src={assets.calenderIcon} alt="calenderIcon" className=" h-4" />

          <label htmlFor="checkIn">Check in</label>
        </div>
        <input
          id="checkIn"
          type="date"
          onChange={handleChange}
          value={formData.checkIn}
          required
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
        />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <img src={assets.calenderIcon} alt="calenderIcon" className=" h-4" />

          <label htmlFor="checkOut">Check out</label>
        </div>
        <input
          id="checkOut"
          type="date"
          onChange={handleChange}
          value={formData.checkOut}
          required
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
        />
      </div>

      <div className="flex md:flex-col max-md:gap-2 max-md:items-center">
        <label htmlFor="guests">Guests</label>
        <input
          min={1}
          max={4}
          id="guests"
          type="number"
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16"
          placeholder="0"
          required
          onChange={handleChange}
          value={formData.guests}
        />
      </div>

      <button className="flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1">
        <img src={assets.searchIcon} alt="searchIcon" className=" h-4" />
        <span>Search</span>
      </button>
    </form>
  );
};

export default BookingForm;

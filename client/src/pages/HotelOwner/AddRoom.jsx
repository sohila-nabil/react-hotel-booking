import React, { useState } from "react";
import Title from "../../components/Title";
import { assets } from "../../assets/assets";

const AddRoom = () => {
  const [images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
  });
  const [formData, setFormData] = useState({
    roomType: "",
    pricePerNight: "",
    amenities: {
      "Free Wi-Fi": false,
      "Free Breakfast": false,
      "Free Service": false,
      "Mountain View": false,
      "Pool Access": false,
    },
  });
  return (
    <form>
      <Title
        align={"left"}
        font={"outfit"}
        title={"Add Room"}
        subTitle={
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi at vel rem quis quae unde nulla eligendi doloremque quia ad?"
        }
      />
      {/* upload area for images */}
      <p className="text-gray-800 mt-10">Images</p>
      <div className="grid grid-cols-2 sm:flex gap-4 my-2 flex-wrap">
        {Object.keys(images).map((img, index) => (
          <label key={index} htmlFor={`roomImages${img}`}>
            <img
              className="max-h-13 cursor-pointer opacity-80"
              src={
                images[img]
                  ? URL.createObjectURL(images[img])
                  : assets.uploadArea
              }
              alt="img"
            />
            <input
              type="file"
              accept="images/*"
              name={`roomImages${img}`}
              id={`roomImages${img}`}
              onChange={(e) => {
                setImages((prev) => ({
                  ...prev,
                  [img]: e.target.files[0],
                }));
              }}
              hidden
            />
          </label>
        ))}
      </div>
      {/* room type */}
      <div className="w-full flex  max-sm:flex-col sm:gap-4 mt-4">
        <div className="flex-1 max-w-48">
          <p className=" text-gray-800 mt-4">Room Type</p>
          <select
            className=" border opacity-70 border-gray-300 mt-1 rounded p-2 w-full"
            onChange={(e) => {
              setFormData((prev) => ({
                ...prev,
                roomType: e.target.value,
              }));
            }}
            value={formData.roomType}
          >
            <option value="" disabled selected>
              Select Room Type
            </option>
            <option value="Single Bed">Single Bed</option>
            <option value="Double Bed">Double Bed</option>
            <option value="Luxury Room">Luxury Room</option>
            <option value="Family Suite">Family Suite</option>
          </select>
        </div>
        {/* price per night */}
        <div className="">
          <p className=" text-gray-800 mt-4">Price Per Night</p>
          <input
            type="number"
            className="w-24 border opacity-70 border-gray-300 mt-1 rounded p-2"
            placeholder="0"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                pricePerNight: e.target.value,
              }))
            }
            value={formData.pricePerNight}
          />
        </div>
      </div>

      <p className=" text-gray-800 mt-4">Amenities</p>
      <div className="flex flex-col flex-wrap mt-1 text-gray-400 max-w-sm">
        {Object.keys(formData.amenities).map((amenity, index) => (
          <div key={index}>
            <input
              type="checkbox"
              id={`aminties${index + 1}`}
              checked={formData.amenities[amenity]}
              onChange={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  amenities: {
                    ...prev.amenities,
                    [amenity]: e.target.checked,
                  },
                }));
              }}
            />
            <label
              className="ml-2 text-gray-800"
              htmlFor={`aminties${index + 1}`}
            >
              {amenity}
            </label>
            <br />
          </div>
        ))}
      </div>
      <button className=" bg-primary text-white px-8 py-2 rounded mt-8 cursor-pointer">Add Room</button>
    </form>
  );
};

export default AddRoom;

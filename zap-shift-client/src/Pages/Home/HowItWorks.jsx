import React from "react";
import car from "../../assets/bookingIcon.png";

const HowItWorks = () => {
  return (
    <div className="py-16 ">
      <h2 className="text-2xl font-bold text-gray-800 mb-8 px-6">
        How it Works
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-transparent hover:border-primary transition-all cursor-pointer">
          <img src={car} alt="icon" className="w-10 h-10 mb-4" />
          <h3 className="text-lg font-semibold text-gray-800">
            Booking Pick & Drop
          </h3>
          <p className="text-gray-600 text-sm mt-2 leading-relaxed">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-transparent hover:border-primary transition-all cursor-pointer">
          <img src={car} alt="icon" className="w-10 h-10 mb-4" />
          <h3 className="text-lg font-semibold text-gray-800">
            Cash On Delivery
          </h3>
          <p className="text-gray-600 text-sm mt-2 leading-relaxed">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-transparent hover:border-primary transition-all cursor-pointer">
          <img src={car} alt="icon" className="w-10 h-10 mb-4" />
          <h3 className="text-lg font-semibold text-gray-800">Delivery Hub</h3>
          <p className="text-gray-600 text-sm mt-2 leading-relaxed">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-transparent hover:border-primary transition-all cursor-pointer">
          <img src={car} alt="icon" className="w-10 h-10 mb-4" />
          <h3 className="text-lg font-semibold text-gray-800">
            Booking SME & Corporate
          </h3>
          <p className="text-gray-600 text-sm mt-2 leading-relaxed">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;

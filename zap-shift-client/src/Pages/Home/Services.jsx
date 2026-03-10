import React from "react";
import service from "../../assets/service.png";

const Services = () => {
  return (
    <div className="py-16 px-20 bg-[#03373D] rounded-3xl my-10">
      <h2 className="text-3xl font-bold text-white text-center">
        Our Services
      </h2>

      <p className="text-gray-300 text-center mt-2 max-w-2xl mx-auto text-sm">
        Enjoy fast, reliable parcel delivery with real-time tracking and zero
        hassle. From personal packages to business shipments — we deliver on
        time, every time.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
          <img src={service} alt="icon" className="w-12 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-800">
            Express & Standard Delivery
          </h3>
          <p className="text-[#606060] text-sm mt-2 leading-relaxed">
            We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet,
            Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6
            hours from pick-up to drop-off.
          </p>
        </div>
        <div className="p-6 rounded-2xl shadow-sm text-center bg-primary">
          <img src={service} alt="icon" className="w-12 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-800">
            Nationwide Delivery
          </h3>
          <p className="text-[#606060] text-sm mt-2 leading-relaxed">
            We deliver parcels nationwide with home delivery in every district,
            ensuring your products reach customers within 48–72 hours.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
          <img src={service} alt="icon" className="w-12 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-800">
            Fulfillment Solution
          </h3>
          <p className="text-[#606060] text-sm mt-2 leading-relaxed">
            We offer customized services with inventory management support,
            online order processing, packaging, and after-sales support.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
          <img src={service} alt="icon" className="w-12 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-800">
            Cash on Home Delivery
          </h3>
          <p className="text-[#606060] text-sm mt-2 leading-relaxed">
            100% cash on delivery anywhere in Bangladesh with guaranteed safety
            of your product.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
          <img src={service} alt="icon" className="w-12 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-800">
            Corporate Service / Contract In Logistics
          </h3>
          <p className="text-[#606060] text-sm mt-2 leading-relaxed">
            Customized corporate services including warehouse and inventory
            management support.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
          <img src={service} alt="icon" className="w-12 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-800">Parcel Return</h3>
          <p className="text-[#606060] text-sm mt-2 leading-relaxed">
            Through reverse logistics, we allow customers to return or exchange
            products with online merchants.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Services;

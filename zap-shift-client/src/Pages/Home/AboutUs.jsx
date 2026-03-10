import React from "react";
import parcel from "../../assets/live-tracking.png";
import support from "../../assets/safe-delivery.png";

const AboutUs = () => {
  return (
    <div className="w-full px-4 md:px-10 lg:px-20 py-10 space-y-8">
      <div className="bg-white shadow-md rounded-xl p-6 flex flex-col md:flex-row items-center gap-6">
        <img src={parcel} alt="Live Tracking" className="w-40 md:w-48" />

        <div className="flex-1">
          <h2 className="text-xl font-semibold text-gray-800">
            Live Parcel Tracking
          </h2>
          <p className="text-gray-600 mt-2">
            Stay updated in real-time with our live parcel tracking feature.
            From pick-up to delivery, monitor your shipment's journey and get
            instant status updates for complete peace of mind.
          </p>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-xl p-6 flex flex-col md:flex-row items-center gap-6">
        <img src={support} alt="Safe Delivery" className="w-40 md:w-48" />

        <div className="flex-1">
          <h2 className="text-xl font-semibold text-gray-800">
            100% Safe Delivery
          </h2>
          <p className="text-gray-600 mt-2">
            We ensure your parcels are handled with the utmost care and
            delivered securely to their destination. Our reliable process
            guarantees safe and damage-free delivery every time.
          </p>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-xl p-6 flex flex-col md:flex-row items-center gap-6">
        <img src={support} alt="Call Support" className="w-40 md:w-48" />

        <div className="flex-1">
          <h2 className="text-xl font-semibold text-gray-800">
            24/7 Call Center Support
          </h2>
          <p className="text-gray-600 mt-2">
            Our dedicated support team is available around the clock to assist
            you with any questions, updates, or delivery concerns—anytime you
            need us.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;

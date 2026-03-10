import React from "react";
import Banner from "../Banner/Banner";
import HowItWorks from "../HowItWorks";
import Services from "../Services";
import Brands from "../Brands/Brands";
import AboutUs from "../AboutUs";
import Reviews from "../Reviews/Reviews";

const reviewsPromise = fetch("/reviews.json").then((res) => res.json());

const Home = () => {
  return (
    <div className="my-10 lg:mx-0 mx-4">
      <Banner></Banner>
      <HowItWorks />
      <Services className=""/>
      <Brands className="my-10" />
        <hr className="border-t-2 max-w-6xl mx-auto border-dotted border-gray-300 my-5" />
        <AboutUs />
        <hr className="max-w-6xl mx-auto border-t-2 border-dotted border-gray-300 my-5" />
    
      <Reviews reviewsPromise={reviewsPromise}></Reviews>
    </div>
  );
};

export default Home;

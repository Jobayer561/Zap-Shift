import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import bannerImg1 from "../../../assets/banner/banner1.png";
import bannerImg2 from "../../../assets/banner/banner2.png";
import bannerImg3 from "../../../assets/banner/banner3.png";
// ICONS
import { RiArrowRightUpLine } from "react-icons/ri";

const Banner = () => {
  return (
    <div className="w-full">
      <Carousel autoPlay={true} infiniteLoop={true} showThumbs={false}>
        <div className="relative">
          <img src={bannerImg1} alt="banner" className="w-full" />
          <div className="absolute left-10 bottom-2 space-y-4">
            <p className="w-[350px] text-gray-500">
              Enjoy fast, reliable parcel delivery with real-time tracking and
              zero hassle.
            </p>

            <div className="flex items-center gap-4 mt-4">
              <button className=" bg-primary text-white font-semibold px-6 py-2 border border-gray-300 rounded-full hover:bg-primary/90 flex items-center gap-2">
                Track Your Parcel
                <span className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center">
                  <RiArrowRightUpLine size={20} />
                </span>
              </button>

              <button className="btn  bg-white text-gray-700 rounded-full px-6 hover:bg-gray-100">
                Be A Rider
              </button>
            </div>
          </div>
        </div>
        <div className="relative">
          <img src={bannerImg2} alt="banner" className="w-full" />
          <div className="absolute left-10 bottom-2 space-y-4">
            <p className="w-[350px] text-gray-500">
              Enjoy fast, reliable parcel delivery with real-time tracking and
              zero hassle.
            </p>

            <div className="flex items-center gap-4 mt-4">
              <button className=" bg-primary text-white font-semibold px-6 py-2 border border-gray-300 rounded-full hover:bg-primary/90 flex items-center gap-2">
                Track Your Parcel
                <span className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center">
                  <RiArrowRightUpLine size={20} />
                </span>
              </button>

              <button className="btn  bg-white text-gray-700 rounded-full px-6 hover:bg-gray-100">
                Be A Rider
              </button>
            </div>
          </div>
        </div>

        <div className="relative">
          <img src={bannerImg3} alt="banner" />
          <div className="absolute left-10 bottom-2 space-y-4">
            <p className="w-[350px] text-gray-500">
              Enjoy fast, reliable parcel delivery with real-time tracking and
              zero hassle.
            </p>

            <div className="flex items-center gap-4 mt-4">
              <button className=" bg-primary text-white font-semibold px-6 py-2 border border-gray-300 rounded-full hover:bg-primary/90 flex items-center gap-2">
                Track Your Parcel
                <span className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center">
                  <RiArrowRightUpLine size={20} />
                </span>
              </button>

              <button className="btn  bg-white text-gray-700 rounded-full px-6 hover:bg-gray-100">
                Be A Rider
              </button>
            </div>
          </div>
        </div>
      </Carousel>
    </div>
  );
};

export default Banner;

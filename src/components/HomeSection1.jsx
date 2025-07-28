import React, { useState, useEffect } from "react";

import pic from "../../assets/pic1.webp";

import pic1 from "../../assets/homeSec1/wipro.png";
import pic2 from "../../assets/homeSec1/tata.jpg";
import pic3 from "../../assets/homeSec1/mpl.jpg";
import pic4 from "../../assets/homeSec1/sharekhan.jpg";
import pic5 from "../../assets/homeSec1/mahindra.jpg";
import pic6 from "../../assets/homeSec1/gaar.jpg";
import pic7 from "../../assets/homeSec1/batterysmart.jpg";

const photos = [pic1, pic2, pic3, pic4, pic5, pic6, pic7];
const duplicatedPhotos = [...photos, ...photos]; // For seamless loop
const images = [pic, pic];
const HomeSection1 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <div className="w-full overflow-hidden flex justify-center items-center">
        <img
          src={images[currentIndex]}
          alt={`slide-${currentIndex}`}
          className="w-full max-h-[80vh] object-contain mx-auto  transition-all duration-1000 ease-in-out "
        />
      </div>
      <p className="text-center wrap-anywhere text-blue-500 text-2xl font-medium sm:text-3xl md:text-4xl md:font-bold ">
        Learn smarter, grow faster — all in one powerful platform.
      </p>
      <div className="overflow-hidden w-full mt-8 relative">
        {/* Inline custom CSS animation */}
        <style>
          {`
      @keyframes scrollLeft {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-scroll-left {
        animation: scrollLeft 15s linear infinite;
      }
    `}
        </style>

        <div className="flex animate-scroll-left w-[100vw]">
          {duplicatedPhotos.map((photo, index) => (
            <div key={index} className="w-[250px] flex-shrink-0 px-2">
              <img
                src={photo}
                alt={`Slide ${index + 1}`}
                className="w-full h-auto rounded-md"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default HomeSection1;
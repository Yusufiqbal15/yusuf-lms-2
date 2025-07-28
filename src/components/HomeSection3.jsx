import React from "react";
import pexel3 from "../../assets/homeSec1/pixel3.jpg";
const data =
  "Our Cloud-based LMS is designed to promote e-learning and to enhance productivity and efficiency of corporate training. Its simple interface allows you to seamlessly create, manage, deliver and track online courses. Equipped with a wide range of features and integration abilities — all at an affordable price — it's one of the best LMS platforms available.";
const HomeSection3 = () => {
  return (
    <section className="w-full bg-[#f8f8f8] py-12 px-4 md:px-16 lg:px-24">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left: Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-indigo-700 mb-6 leading-tight">
            Available as a Cloud LMS
            <br />
            and Self-Hosted LMS
          </h2>

          <p className="text-gray-700 mb-6">{data}</p>

          <button className="text-indigo-600 font-bold text-lg hover:underline flex items-center gap-2">
            Know more
            <span className="w-10 h-1 bg-indigo-600 inline-block" />
          </button>
        </div>

        {/* Right: Image Placeholder */}
        <div className="w-full md:w-1/2 flex justify-center">
          {/* Replace below div with your image tag */}
          <div className="relative w-[500px] h-[300px] bg-gray-300 rounded-xl shadow-lg overflow-hidden">
            <img src={pexel3} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSection3;
import React from "react";

const HomeSection2 = () => {
  const features = [
    "Experience the intuitive interface and easy-to-use course creation tools that support multiple formats. Review performance and gain insight into training impact with reports and dashboards. Gather feedback from learners using the survey tool. Track training completion with extensive reporting. Managers and trainers get access to team progress reports.",
  ];

  return (
    <section className="w-full bg-[#f8f8f8] py-12 px-4 md:px-16 lg:px-24 mt-6 sm:mt-8">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        {/* Left: Phone Mockups Placeholder */}
        <div className="w-full md:w-1/2 flex justify-center relative">
          {/* Replace below div with your <img src="..." /> */}
          {/* <div className="relative w-[350px] h-[300px] bg-gray-300 rounded-2xl shadow-lg overflow-hidden"> */}
            {/* You can insert your own image(s) here */}
            <img src="l1.jpg" alt="learning" />
          {/* </div> */}
        </div>

        {/* Right: Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-indigo-700 mb-4">
            LEARNING MANAGEMENT SYSTEM SIMPLIFIED!
          </h2>

          <p className="text-lg font-semibold text-gray-800 mb-4">
            AI-Powered Learning & Skilling LMS that helps create, manage,
            deliver and track Online Courses.
          </p>

          <p className="text-gray-600 mb-6">{features}</p>

          <button className="text-indigo-600 font-bold text-lg hover:underline flex items-center gap-2">
            Know more
            <span className="w-10 h-1 bg-indigo-600 inline-block" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomeSection2;
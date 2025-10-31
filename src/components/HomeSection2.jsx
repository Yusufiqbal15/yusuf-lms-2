import { useState } from "react";

const HomeSection2 = () => {
  const [showMore, setShowMore] = useState(false);
  
  const features = [
    "Experience the intuitive interface and easy-to-use course creation tools that support multiple formats. Review performance and gain insight into training impact with reports and dashboards. Gather feedback from learners using the survey tool. Track training completion with extensive reporting. Managers and trainers get access to team progress reports.",
  ];

  const additionalDetails = [
    {
      title: "Course Creation & Management",
      description: "Create engaging courses with multimedia content, interactive quizzes, and assignments. Support for SCORM, video lectures, and downloadable resources."
    },
    {
      title: "Advanced Analytics & Reporting",
      description: "Comprehensive dashboards showing learner progress, completion rates, assessment scores, and detailed analytics to measure training effectiveness."
    },
    {
      title: "User Management & Roles",
      description: "Flexible user management system with role-based access control for administrators, instructors, and learners with customizable permissions."
    },
    {
      title: "Assessment & Certification",
      description: "Create various types of assessments including quizzes, assignments, and final exams. Automatic certificate generation upon course completion."
    },
    {
      title: "Mobile Learning & Accessibility",
      description: "Responsive design ensures seamless learning experience across all devices. Offline content access and progress synchronization available."
    }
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

          {/* Expandable Details Section */}
          {showMore && (
            <div className="mb-6 space-y-4 bg-white p-6 rounded-lg shadow-md border-l-4 border-indigo-600">
              <h3 className="text-xl font-bold text-indigo-700 mb-4">Key Features & Benefits</h3>
              {additionalDetails.map((detail, index) => (
                <div key={index} className="border-b border-gray-100 pb-3 last:border-b-0">
                  <h4 className="font-semibold text-gray-800 mb-2">{detail.title}</h4>
                  <p className="text-gray-600 text-sm">{detail.description}</p>
                </div>
              ))}
            </div>
          )}

          <button 
            onClick={() => setShowMore(!showMore)}
            className="text-indigo-600 font-bold text-lg hover:underline flex items-center gap-2 transition-all duration-300"
          >
            {showMore ? 'Show less' : 'Know more'}
            <span className={`w-10 h-1 bg-indigo-600 inline-block transition-transform duration-300 ${showMore ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomeSection2;
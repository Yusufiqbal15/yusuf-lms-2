import { useState } from "react";

const HomeSection2 = () => {
  const features = [
    "Experience the intuitive interface and easy-to-use course creation tools that support multiple formats. Review performance and gain insight into training impact with reports and dashboards. Gather feedback from learners using the survey tool. Track training completion with extensive reporting. Managers and trainers get access to team progress reports.",
  ];

  const [showExtra, setShowExtra] = useState(false);

  return (
    <section className="w-full bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-16 px-4 md:px-16 lg:px-24 mt-6 sm:mt-8 rounded-2xl shadow-2xl">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* Left: Phone Mockups Placeholder */}
        <div className="w-full md:w-1/2 flex justify-center relative">
          {/* <div className="relative w-full max-w-md"> */}
            
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-transparent to-blue-400/10 rounded-2xl pointer-events-none" />
          
          <img src="l1.jpg" alt="learning" className="w-full rounded-2xl shadow-xl border border-indigo-100 object-cover" />
        </div>

        {/* Right: Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            <span className="bg-gradient-to-r from-indigo-600 to-blue-400 bg-clip-text text-transparent">LEARNING MANAGEMENT SYSTEM</span> SIMPLIFIED!
          </h2>

          <p className="text-xl font-semibold text-indigo-700 mb-4">
            AI-Powered Learning & Skilling LMS that helps create, manage, deliver and track Online Courses.
          </p>

          <p className="text-gray-700 mb-6 text-base md:text-lg font-medium">{features}</p>

          <button
            className="mt-2 px-6 py-2 bg-gradient-to-r from-indigo-500 to-blue-400 text-white font-bold text-lg rounded-full shadow hover:from-indigo-600 hover:to-blue-500 transition flex items-center gap-2 mx-auto md:mx-0"
            onClick={() => setShowExtra((prev) => !prev)}
          >
            Know more
            <svg className={`w-5 h-5 transform transition-transform ${showExtra ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>

          {showExtra && (
            <div className="mt-8 p-6 bg-indigo-50 rounded-2xl shadow-xl border border-indigo-100">
              <h3 className="text-xl font-bold text-indigo-700 mb-3">Extra Features</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 text-base">
                <li>Custom branding and white-label options for your organization</li>
                <li>Mobile-friendly design for learning on the go</li>
                <li>Integrated video conferencing and chat tools</li>
                <li>Advanced analytics and progress tracking</li>
                <li>Automated certificate generation for completed courses</li>
                <li>Role-based access for admins, instructors, and students</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HomeSection2;
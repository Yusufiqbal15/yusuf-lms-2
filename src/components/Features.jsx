import { useState } from "react";

const features = [
  {
    title: "Effortless Course Creation & Management",
    icon: "📘",
    description:
      "Create courses based on different completion criteria. Add to course library for self-enrollment or request-based enrollment. Target courses to specific departments or designations.",
  },
  {
    title: "Upload Course Material in Various Formats",
    icon: "📄",
    description:
      "Upload engaging content like HTML, PDF, videos, documents, image slides, Excel sheets, assignments, assessments, polls, surveys, SCORM, exams, etc.",
  },
  {
    title: "Manage Learners & Batches",
    icon: "👥",
    description:
      "Easily manage individual trainees and groups. Register, enroll, and notify via email. Bulk add using CSV import and manage batch enrollments.",
  },
  {
    title: "AI Proctored Exams",
    icon: "🛡",
    description:
      "Conduct AI-based webcam proctored exams. Set alert intervals and capture images of unauthorized activities.",
  },
  {
    title: "Recommendation Engine",
    icon: "💡",
    description:
      "Recommend courses based on criteria like department, designation, branch, or proficiency using the AI-based recommendation engine.",
  },
  {
    title: "Automation",
    icon: "⚙",
    description:
      "Automate enrollments on registration, course completion, or on specific dates/times using rule-based triggers.",
  },
];

const Features = () => {
  const [showExtra, setShowExtra] = useState(false);

  return (
    <section className="w-full bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-16 px-4 md:px-16 lg:px-24 shadow-2xl">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-12 leading-tight">
        <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">Features</span>
      </h2>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-4 text-left bg-white rounded-2xl shadow-xl border border-indigo-100 p-6 hover:shadow-2xl transition duration-300"
          >
            <div className="w-full flex justify-center items-center text-4xl mb-2">{feature.icon}</div>
            <h3 className="text-xl font-bold text-indigo-600 text-center">
              {feature.title}
            </h3>
            <p className="text-gray-700 text-base text-justify">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-14">
        <button
          className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-blue-400 text-white font-bold text-lg rounded-full shadow hover:from-indigo-600 hover:to-blue-500 transition flex items-center gap-2"
          onClick={() => setShowExtra((prev) => !prev)}
        >
          View more features
          <svg className={`w-5 h-5 transform transition-transform ${showExtra ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      {showExtra && (
        <div className="mt-10 p-8 bg-indigo-50 rounded-2xl shadow-xl border border-indigo-100 text-gray-800 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-indigo-600 mb-4">More Features</h3>
          <ul className="list-disc pl-6 space-y-2 text-base">
            <li>Gamification tools to boost learner engagement</li>
            <li>API integrations for HRMS, CRM, and other platforms</li>
            <li>Multi-language support for global teams</li>
            <li>Offline access for mobile learning</li>
            <li>Customizable notifications and reminders</li>
            <li>Advanced security and data privacy controls</li>
            <li>Dedicated support and onboarding assistance</li>
          </ul>
        </div>
      )}
    </section>
  );
};

export default Features;
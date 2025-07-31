import React from "react";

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
  return (
    <section className="w-full bg-white py-16 px-4 md:px-16 lg:px-24">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-600 mb-12">
        Features
      </h2>

      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-start gap-4 text-left"
          >
            {/* Replace emoji with icons/images if needed */}
            <div className="text-4xl">{feature.icon}</div>
            <h3 className="text-xl font-bold text-indigo-600">
              {feature.title}
            </h3>
            <p className="text-gray-700 text-justify">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <button className="text-indigo-500 font-bold text-lg hover:underline flex items-center gap-2">
          View more features
          <span className="w-10 h-1 bg-indigo-500 inline-block" />
        </button>
      </div>
    </section>
  );
};

export default Features;
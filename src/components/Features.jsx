import { useState } from "react";

const features = [
  {
    title: "Live Spoken English Classes",
    icon: "🎤",
    description:
      "Interactive live sessions to improve fluency, pronunciation, and confidence in speaking English with expert trainers.",
  },
  {
    title: "Comprehensive Grammar Lessons",
    icon: "�",
    description:
      "Step-by-step grammar modules covering tenses, sentence structure, punctuation, and error correction with practical exercises.",
  },
  {
    title: "IELTS & TOEFL Exam Preparation",
    icon: "�",
    description:
      "Mock tests, tips, and personalized feedback for international English exams. Focus on reading, writing, listening, and speaking.",
  },
  {
    title: "Business English Training",
    icon: "�",
    description:
      "Professional communication, email writing, presentation skills, and business vocabulary for workplace success.",
  },
  {
    title: "English for Kids",
    icon: "🧒",
    description:
      "Fun and engaging classes for children to build strong English foundations through games, stories, and activities.",
  },
  {
    title: "Advanced English Literature",
    icon: "📖",
    description:
      "Explore classic and modern literature, improve reading comprehension, and develop critical thinking skills.",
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
        <div className="mt-10 p-8 bg-green-50 rounded-2xl shadow-xl border border-green-100 text-gray-800 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-green-700 mb-4">More English Course Features</h3>
          <ul className="list-disc pl-6 space-y-2 text-base">
            <li>Personalized learning paths for every student</li>
            <li>Downloadable study materials and practice worksheets</li>
            <li>Progress tracking and completion certificates</li>
            <li>Access to recorded sessions for revision</li>
            <li>Interactive quizzes and assignments</li>
            <li>One-on-one doubt clearing sessions</li>
            <li>Community forums for peer learning</li>
          </ul>
        </div>
      )}
    </section>
  );
};

export default Features;
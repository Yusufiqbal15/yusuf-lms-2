const categories = [
  {
    id: 1,
    name: 'Spoken English',
    description: 'Improve your fluency, pronunciation, and confidence in speaking English.',
    color: 'from-green-400 to-blue-500',
  },
  {
    id: 2,
    name: 'English Grammar',
    description: 'Master grammar rules, sentence structure, and writing skills.',
    color: 'from-pink-400 to-purple-500',
  },
  {
    id: 3,
    name: 'IELTS & TOEFL Preparation',
    description: 'Get ready for international English exams with expert guidance.',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    id: 4,
    name: 'Business English',
    description: 'Learn professional communication, email writing, and presentation skills.',
    color: 'from-blue-400 to-indigo-500',
  },
];

import { useState } from 'react';

const details = {
  1: {
    title: 'Spoken English',
    content: 'This course helps you improve your spoken English skills, including fluency, pronunciation, and confidence. Includes interactive sessions, role plays, and real-life scenarios.'
  },
  2: {
    title: 'English Grammar',
    content: 'Master grammar rules, sentence structure, and writing skills. Covers tenses, parts of speech, punctuation, and error correction with practical exercises.'
  },
  3: {
    title: 'IELTS & TOEFL Preparation',
    content: 'Comprehensive training for international English exams. Includes mock tests, tips for reading, writing, listening, and speaking modules, and personalized feedback.'
  },
  4: {
    title: 'Business English',
    content: 'Learn professional communication, email writing, presentation skills, and business vocabulary. Practice meetings, negotiations, and workplace scenarios.'
  }
};

const CourseCategory = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">🏷️ Course Categories</h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 justify-center">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`bg-gradient-to-r ${cat.color} p-6 rounded-2xl shadow-lg flex flex-col hover:shadow-2xl transition-shadow duration-300 text-white focus:outline-none focus:ring-4 focus:ring-green-300`}
              onClick={() => setSelected(cat.id)}
              aria-label={`View details for ${cat.name}`}
            >
              <h3 className="text-xl font-semibold mb-2">{cat.name}</h3>
              <p className="text-sm opacity-90">{cat.description}</p>
              {/* Removed 'View Details' button for a cleaner look */}
            </button>
          ))}
        </div>

        {/* Modal for details */}
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative animate-fade-in">
              <button
                className="absolute top-3 right-3 text-green-700 hover:text-green-900 text-2xl font-bold focus:outline-none"
                onClick={() => setSelected(null)}
                aria-label="Close details"
              >
                &times;
              </button>
              <h3 className="text-2xl font-bold text-green-800 mb-4">{details[selected].title}</h3>
              <p className="text-gray-700 text-base mb-2">{details[selected].content}</p>
              <div className="mt-4 flex justify-end">
                <button
                  className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-2 px-5 rounded-lg shadow transition-colors duration-200"
                  onClick={() => setSelected(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCategory;

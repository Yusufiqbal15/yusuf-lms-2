import { useState } from 'react';
import { FaVideo } from 'react-icons/fa';

const LiveClasses = () => {
  // Removed liveClasses and schedule section

  const [recordings, setRecordings] = useState([
    {
      id: 1,
      title: 'React Intro Recording',
      date: '2025-07-20',
      recording_url: 'https://youtube.com/sample1',
    },
    {
      id: 2,
      title: 'FastAPI Setup Recording',
      date: '2025-07-23',
      recording_url: 'https://youtube.com/sample2',
    },
  ]);

  // Removed schedule, live, and upload handlers

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg flex items-center justify-center gap-2">
          <FaVideo className="text-green-600" /> Recorded Classes
        </h2>
        <div className="w-full max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-8 border border-green-100">
          <h3 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 drop-shadow-lg flex items-center justify-center gap-2">🎞️ Recorded Sessions</h3>
          <div className="space-y-8">
            {recordings.map((r) => (
              <div key={r.id} className="bg-green-50 rounded-xl p-5 shadow border border-green-100 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="text-lg font-semibold text-green-900">{r.title}</div>
                <div className="text-xs text-gray-500 mt-1 sm:mt-0">{r.date}</div>
                <a
                  href={r.recording_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-green-700 underline font-semibold hover:text-green-900 transition-colors duration-200"
                >
                  Watch
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LiveClasses;

import { useState } from 'react';
import { FaVideo } from 'react-icons/fa';
import StudentLogin from './StudentLogin';

const LiveClasses = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [recordings] = useState([
    {
      id: 1,
      title: 'React Intro Recording',
      date: '2025-07-20',
      recording_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: 2,
      title: 'FastAPI Setup Recording',
      date: '2025-07-23',
      recording_url: 'https://www.w3schools.com/html/movie.mp4',
    },
  ]);
  const [selected, setSelected] = useState(recordings[0]);

  if (!isLoggedIn) {
    return <StudentLogin onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg flex items-center justify-center gap-2">
          <FaVideo className="text-green-600" /> Recorded Classes
        </h2>
        <div className="flex flex-col md:flex-row gap-8 bg-white rounded-2xl shadow-lg p-8 border border-green-100">
          {/* Main Video Player */}
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="w-full aspect-video bg-black rounded-xl flex items-center justify-center mb-4">
              <video key={selected.recording_url} controls className="w-full h-full rounded-xl bg-black">
                <source src={selected.recording_url} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="text-green-700 font-semibold text-center text-lg mb-2">{selected.title}</div>
            <div className="text-xs text-gray-500 text-center mb-4">{selected.date}</div>
          </div>
          {/* Video List */}
          <div className="w-full md:w-80 flex flex-col gap-4">
            <h3 className="text-xl font-bold text-green-800 mb-2 text-center md:text-left">All Recordings</h3>
            <div className="flex flex-col gap-3 overflow-y-auto max-h-[400px]">
              {recordings.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelected(r)}
                  className={`flex flex-col items-start p-4 rounded-xl border shadow transition-all duration-200 text-left ${selected.id === r.id ? 'bg-green-100 border-green-400' : 'bg-green-50 border-green-100 hover:bg-green-200'}`}
                >
                  <span className="font-semibold text-green-900">{r.title}</span>
                  <span className="text-xs text-gray-500">{r.date}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LiveClasses;

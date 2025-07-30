import { useState } from 'react';
import { FaVideo } from 'react-icons/fa';
import StudentLogin from './StudentLogin';

const LiveClasses = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [recordings] = useState([
    {
      id: 1,
      title: 'Spoken English - Live Recording',
      date: '2025-07-20',
      recording_url: '/english-spoken-recording.mp4',
      pdf_url: '/pdfs/spoken-english.pdf',
      syllabus_percent: 80,
      lecture_percent: 60,
    },
    {
      id: 2,
      title: 'English Grammar Workshop',
      date: '2025-07-23',
      recording_url: '/english-grammar-recording.mp4',
      pdf_url: '/pdfs/grammar.pdf',
      syllabus_percent: 50,
      lecture_percent: 40,
    },
    {
      id: 3,
      title: 'IELTS Preparation Q&A',
      date: '2025-07-25',
      recording_url: '/ielts-recording.mp4',
      pdf_url: '/pdfs/ielts.pdf',
      syllabus_percent: 70,
      lecture_percent: 55,
    },
    {
      id: 4,
      title: 'Business English Communication',
      date: '2025-07-27',
      recording_url: '/business-english-recording.mp4',
      pdf_url: '/pdfs/business-english.pdf',
      syllabus_percent: 60,
      lecture_percent: 50,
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
            <a
              href={selected.pdf_url}
              download
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition mb-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download PDF
            </a>
            <div className="w-full flex flex-col items-center gap-2 mb-2">
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-green-500 h-4 rounded-full text-xs text-white flex items-center justify-center"
                  style={{ width: `${selected.syllabus_percent}%` }}
                >
                  {selected.syllabus_percent}% Syllabus Completed
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-blue-500 h-4 rounded-full text-xs text-white flex items-center justify-center"
                  style={{ width: `${selected.lecture_percent}%` }}
                >
                  {selected.lecture_percent}% Lectures Studied
                </div>
              </div>
            </div>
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

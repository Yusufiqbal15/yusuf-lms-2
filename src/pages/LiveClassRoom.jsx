import { useState } from 'react';

// Sample students data (English class)
const students = [
  { id: 1, name: 'Mohd Soyeb', phone: '9876543210' },
  { id: 2, name: 'Rahul Mehra', phone: '9123456789' },
  { id: 3, name: 'Ayesha Khan', phone: '9988776655' },
  { id: 4, name: 'John Brown', phone: '9001122334' },
];

import { useNavigate } from 'react-router-dom';

const LiveClassRoom = () => {
  const [isLive, setIsLive] = useState(true);
  const [comments, setComments] = useState([
    { id: 1, name: 'Priya Singh', text: 'Excited to improve my English!' },
    { id: 2, name: 'Rahul Mehra', text: 'Good afternoon, everyone!' },
  ]);
  const [commentInput, setCommentInput] = useState('');
  const [notes, setNotes] = useState('');
  const [ended, setEnded] = useState(false);
  const navigate = useNavigate();

  // Simulate class info and video URL
  const classTitle = 'Spoken English - Live Session';
  const videoUrl = '/english-spoken-recording.mp4';

  // Simulate upload to recordings (localStorage)
  const handleEndClass = () => {
    setIsLive(false);
    setEnded(true);
    // Save to localStorage for demo
    const recordings = JSON.parse(localStorage.getItem('recordings') || '[]');
    recordings.unshift({
      id: Date.now(),
      title: `${classTitle} Recording`,
      date: new Date().toISOString().slice(0, 10),
      recording_url: videoUrl,
    });
    localStorage.setItem('recordings', JSON.stringify(recordings));
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (commentInput.trim()) {
      setComments([
        ...comments,
        { id: Date.now(), name: 'You', text: commentInput }
      ]);
      setCommentInput('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex flex-col items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-400 flex flex-col items-center">
        {/* Class Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-green-800 mb-4 text-center w-full">Live Class: {classTitle}</h2>

        {/* Video Section */}
        <div className="w-full flex flex-col md:flex-row gap-8 mb-8">
          <div className="flex-1 flex flex-col items-center">
            <div className="w-full aspect-video bg-black rounded-xl flex items-center justify-center mb-2">
              <video controls className="w-full h-full rounded-xl bg-black">
                <source src={videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="text-green-700 font-semibold text-center">Live Video Stream</div>
            <div className="flex flex-col md:flex-row gap-4 justify-center mt-4 mb-2">
              <a
                href="https://zoom.us/j/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded shadow transition text-center"
              >
                Join via Zoom
              </a>
              <a
                href="https://meet.google.com/abc-defg-hij"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded shadow transition text-center"
              >
                Join via Google Meet
              </a>
            </div>
            {isLive && !ended && (
              <button
                onClick={handleEndClass}
                className="mt-2 bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white font-semibold py-2 px-6 rounded-lg shadow transition-colors duration-200"
              >
                End Class
              </button>
            )}
            {ended && (
              <div className="mt-4 text-green-700 font-semibold text-center">
                Class ended. Recording is now available on the <button onClick={() => navigate('/recording')} className="underline text-blue-700 hover:text-blue-900">Recorded Classes</button> page.
              </div>
            )}
          </div>

          {/* Chat/Comments Section */}
          <div className="w-full md:w-80 flex flex-col bg-green-50 border border-green-100 rounded-xl p-4 shadow h-[320px]">
            <div className="font-semibold text-green-900 mb-2">Class Chat</div>
            <div className="flex-1 overflow-y-auto mb-2 space-y-2 pr-1">
              {comments.map((c) => (
                <div key={c.id} className="bg-white rounded px-3 py-1 text-sm shadow border border-green-100">
                  <span className="font-bold text-green-700 mr-2">{c.name}:</span> {c.text}
                </div>
              ))}
            </div>
            <form onSubmit={handleCommentSubmit} className="flex gap-2 mt-auto">
              <input
                type="text"
                value={commentInput}
                onChange={e => setCommentInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 border border-green-200 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-semibold">Send</button>
            </form>
          </div>
        </div>

        {/* Notes Section */}
        <div className="w-full bg-green-50 border border-green-100 rounded-xl p-4 shadow flex flex-col mb-8">
          <div className="font-semibold text-green-900 mb-2">Class Notes</div>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Write your notes here..."
            rows={4}
            className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
          />
        </div>

        {/* Students List */}
        <div className="w-full">
          <h3 className="text-lg font-semibold text-green-900 mb-4">Students in this class:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {students.map((student) => (
              <div key={student.id} className="bg-green-50 border border-green-100 rounded-xl p-4 flex flex-col items-start shadow">
                <span className="font-bold text-green-800">{student.name}</span>
                <span className="text-gray-600 text-sm">{student.phone}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveClassRoom;

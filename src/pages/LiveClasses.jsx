import { useState, useEffect } from 'react';
import { FaVideo, FaEye, FaDownload, FaClock, FaCalendar, FaUser } from 'react-icons/fa';
import StudentLogin from './StudentLogin';

const LiveClasses = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [recordings, setRecordings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  // API Base URL
  const API_BASE_URL = 'http://127.0.0.1:8000';

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      fetchRecordings(token);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchRecordings = async (token) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/recordings/my-recordings`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setRecordings(data || []);
        if (data && data.length > 0) {
          setSelected(data[0]);
        }
        console.log('Fetched recordings:', data);
      } else {
        console.error('Failed to fetch recordings:', response.statusText);
        const errorText = await response.text();
        console.error('Response body:', errorText);
        
        // Set fallback static data if API fails
        const fallbackData = [
          {
            id: 1,
            title: 'Spoken English - Live Recording',
            course_title: 'Spoken English Mastery',
            instructor_name: 'Ms. Johnson',
            recorded_date: '2025-07-20T15:00:00Z',
            video_url: '/english-spoken-recording.mp4',
            pdf_url: '/pdfs/spoken-english.pdf',
            syllabus_percent: 80,
            lecture_percent: 60,
            view_count: 45,
            duration_minutes: 60
          },
          {
            id: 2,
            title: 'English Grammar Workshop - Recording',
            course_title: 'English Grammar',
            instructor_name: 'Ms. Patel',
            recorded_date: '2025-07-23T16:00:00Z',
            video_url: '/english-grammar-recording.mp4',
            pdf_url: '/pdfs/grammar.pdf',
            syllabus_percent: 50,
            lecture_percent: 40,
            view_count: 32,
            duration_minutes: 90
          },
          {
            id: 3,
            title: 'IELTS Preparation Q&A - Recording',
            course_title: 'IELTS Preparation',
            instructor_name: 'Mr. Brown',
            recorded_date: '2025-07-25T17:00:00Z',
            video_url: '/ielts-recording.mp4',
            pdf_url: '/pdfs/ielts.pdf',
            syllabus_percent: 70,
            lecture_percent: 55,
            view_count: 67,
            duration_minutes: 45
          },
          {
            id: 4,
            title: 'Business English Communication - Recording',
            course_title: 'Business English',
            instructor_name: 'Ms. Green',
            recorded_date: '2025-07-27T14:00:00Z',
            video_url: '/business-english-recording.mp4',
            pdf_url: '/pdfs/business-english.pdf',
            syllabus_percent: 60,
            lecture_percent: 50,
            view_count: 28,
            duration_minutes: 75
          },
        ];
        setRecordings(fallbackData);
        setSelected(fallbackData[0]);
      }
    } catch (error) {
      console.error('Error fetching recordings:', error);
      setError('Failed to load recordings');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    const token = localStorage.getItem('token');
    if (token) {
      fetchRecordings(token);
    }
  };

  const handleRecordingView = async (recording) => {
    setSelected(recording);
    
    // Increment view count if it's a real recording from API
    if (recording.id && typeof recording.id === 'string') {
      try {
        const token = localStorage.getItem('token');
        await fetch(`${API_BASE_URL}/recordings/view/${recording.id}`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
      } catch (error) {
        console.log('Failed to update view count:', error);
      }
    }
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    } catch (error) {
      return dateString;
    }
  };

  if (!isLoggedIn) {
    return <StudentLogin onLogin={handleLogin} />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-green-800 text-lg font-semibold">Loading recorded classes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg flex items-center justify-center gap-2">
          <FaVideo className="text-green-600" /> Recorded Classes
        </h2>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {recordings.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-green-100 text-center">
            <FaVideo className="text-gray-400 text-6xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Recorded Classes Available</h3>
            <p className="text-gray-500">Recordings will appear here after live classes are completed.</p>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-8 bg-white rounded-2xl shadow-lg p-8 border border-green-100">
            {/* Main Video Player */}
            <div className="flex-1 flex flex-col items-center justify-center">
              {selected && (
                <>
                  <div className="w-full aspect-video bg-black rounded-xl flex items-center justify-center mb-4">
                    <video key={selected.video_url} controls className="w-full h-full rounded-xl bg-black">
                      <source src={selected.video_url} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  
                  {/* Recording Details */}
                  <div className="w-full text-center mb-4">
                    <h3 className="text-green-700 font-semibold text-lg mb-2">{selected.title}</h3>
                    <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <FaUser className="text-green-600" />
                        <span>{selected.instructor_name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FaCalendar className="text-blue-600" />
                        <span>{formatDate(selected.recorded_date)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FaClock className="text-orange-600" />
                        <span>{selected.duration_minutes} min</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FaEye className="text-purple-600" />
                        <span>{selected.view_count || 0} views</span>
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-500 mb-2">Course: {selected.course_title}</div>
                  </div>
                  
                  {/* Download PDF Button */}
                  {selected.pdf_url && (
                    <a
                      href={selected.pdf_url}
                      download
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition mb-4"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaDownload />
                      Download PDF
                    </a>
                  )}
                  
                  {/* Progress Bars */}
                  <div className="w-full flex flex-col items-center gap-2 mb-2">
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div
                        className="bg-green-500 h-4 rounded-full text-xs text-white flex items-center justify-center"
                        style={{ width: `${selected.syllabus_percent || 0}%` }}
                      >
                        {selected.syllabus_percent || 0}% Syllabus Completed
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div
                        className="bg-blue-500 h-4 rounded-full text-xs text-white flex items-center justify-center"
                        style={{ width: `${selected.lecture_percent || 0}%` }}
                      >
                        {selected.lecture_percent || 0}% Lectures Studied
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            
            {/* Video List */}
            <div className="w-full md:w-80 flex flex-col gap-4">
              <h3 className="text-xl font-bold text-green-800 mb-2 text-center md:text-left">
                All Recordings ({recordings.length})
              </h3>
              <div className="flex flex-col gap-3 overflow-y-auto max-h-[400px]">
                {recordings.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => handleRecordingView(r)}
                    className={`flex flex-col items-start p-4 rounded-xl border shadow transition-all duration-200 text-left ${
                      selected && selected.id === r.id 
                        ? 'bg-green-100 border-green-400' 
                        : 'bg-green-50 border-green-100 hover:bg-green-200'
                    }`}
                  >
                    <span className="font-semibold text-green-900 mb-1">{r.title}</span>
                    <span className="text-xs text-gray-600 mb-1">{r.course_title}</span>
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs text-gray-500">{formatDate(r.recorded_date)}</span>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <FaEye className="text-purple-500" />
                        <span>{r.view_count || 0}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LiveClasses;

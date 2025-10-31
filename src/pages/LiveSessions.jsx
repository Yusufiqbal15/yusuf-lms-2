import { useState, useEffect } from 'react';
import { FaVideo, FaUsers, FaClock, FaCalendar, FaExternalLinkAlt, FaPlay } from 'react-icons/fa';
import StudentLogin from './StudentLogin';

const LiveSessions = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [liveSessions, setLiveSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // API Base URL
  const API_BASE_URL = 'http://127.0.0.1:8000';

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      fetchLiveSessions(token);
      
      // Refresh sessions every 30 seconds to update status
      const interval = setInterval(() => {
        fetchLiveSessions(token);
      }, 30000);
      
      return () => clearInterval(interval);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchLiveSessions = async (token) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/live-sessions/upcoming`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setLiveSessions(data || []);
        console.log('Fetched live sessions:', data);
      } else {
        console.error('Failed to fetch live sessions:', response.statusText);
        
        // Set fallback static data if API fails
        const fallbackData = [
          {
            id: "1",
            title: "IELTS Speaking Practice",
            course_title: "IELTS Preparation", 
            instructor_name: "Ms. Patel",
            scheduled_date: "2025-08-07T19:00:00Z",
            duration_minutes: 60,
            meeting_link: "https://meet.google.com/ielts-speaking",
            status: "upcoming",
            current_participants: 0,
            max_participants: 15
          },
          {
            id: "2",
            title: "Business Email Writing Workshop",
            course_title: "Business English Communication",
            instructor_name: "Mr. Brown", 
            scheduled_date: "2025-08-07T18:00:00Z",
            duration_minutes: 90,
            meeting_link: "https://zoom.us/j/business-email",
            status: "live",
            current_participants: 8,
            max_participants: 20
          },
          {
            id: "3",
            title: "Python Programming Q&A",
            course_title: "Python Basics",
            instructor_name: "Dr. Smith",
            scheduled_date: "2025-08-08T16:00:00Z", 
            duration_minutes: 45,
            meeting_link: "https://meet.google.com/python-qa",
            status: "upcoming",
            current_participants: 0,
            max_participants: 25
          }
        ];
        setLiveSessions(fallbackData);
      }
    } catch (error) {
      console.error('Error fetching live sessions:', error);
      setError('Failed to load live sessions');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    const token = localStorage.getItem('token');
    if (token) {
      fetchLiveSessions(token);
    }
  };

  const handleJoinSession = (session) => {
    if (session.meeting_link) {
      // Open meeting link in new tab
      window.open(session.meeting_link, '_blank');
      
      // Optionally call join API to increment participant count
      joinSessionAPI(session.id);
    } else {
      alert('Meeting link not available for this session');
    }
  };

  const joinSessionAPI = async (sessionId) => {
    try {
      const token = localStorage.getItem('token');
      await fetch(`${API_BASE_URL}/live-sessions/join/${sessionId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
    } catch (error) {
      console.log('Failed to update participant count:', error);
    }
  };

  const formatSessionDate = (dateString) => {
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

  const getSessionStatus = (session) => {
    const now = new Date();
    const sessionStart = new Date(session.scheduled_date);
    const sessionEnd = new Date(sessionStart.getTime() + session.duration_minutes * 60000);

    if (session.status === 'live' || (sessionStart <= now && now <= sessionEnd)) {
      return 'live';
    } else if (now < sessionStart) {
      return 'upcoming';
    } else {
      return 'completed';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'live':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            LIVE
          </span>
        );
      case 'upcoming':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            <FaClock className="w-3 h-3" />
            Upcoming
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
            Completed
          </span>
        );
      default:
        return null;
    }
  };

  if (!isLoggedIn) {
    return <StudentLogin onLogin={handleLogin} />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-red-800 text-lg font-semibold">Loading live sessions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-8 px-2 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-red-800 mb-10 drop-shadow-lg flex items-center justify-center gap-2">
          <FaVideo className="text-red-600" /> Live Sessions
        </h2>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {liveSessions.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-red-100 text-center">
            <FaVideo className="text-gray-400 text-6xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Live Sessions Available</h3>
            <p className="text-gray-500">Live sessions will appear here when scheduled by your instructors.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {liveSessions.map((session) => {
              const status = getSessionStatus(session);
              return (
                <div key={session.id} className="bg-white rounded-2xl shadow-lg border border-red-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  {/* Session Header */}
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold text-red-800 line-clamp-2">{session.title}</h3>
                      {getStatusBadge(status)}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{session.course_title}</p>
                  </div>

                  {/* Session Details */}
                  <div className="p-6">
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FaCalendar className="text-blue-500 w-4 h-4" />
                        <span>{formatSessionDate(session.scheduled_date)}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FaClock className="text-orange-500 w-4 h-4" />
                        <span>{session.duration_minutes} minutes</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FaUsers className="text-green-500 w-4 h-4" />
                        <span>{session.current_participants || 0} / {session.max_participants || 'Unlimited'} participants</span>
                      </div>
                      
                      <div className="text-sm text-gray-600">
                        <strong>Instructor:</strong> {session.instructor_name}
                      </div>
                    </div>

                    {/* Join Button */}
                    {status === 'live' ? (
                      <button
                        onClick={() => handleJoinSession(session)}
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                      >
                        <FaPlay className="w-4 h-4" />
                        Join Live Session
                      </button>
                    ) : status === 'upcoming' ? (
                      <button
                        onClick={() => handleJoinSession(session)}
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                      >
                        <FaExternalLinkAlt className="w-4 h-4" />
                        Join When Live
                      </button>
                    ) : (
                      <button
                        disabled
                        className="w-full bg-gray-300 text-gray-500 font-bold py-3 px-4 rounded-lg cursor-not-allowed"
                      >
                        Session Completed
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Info Section */}
        <div className="mt-10 bg-white rounded-2xl shadow-lg border border-red-100 p-8">
          <h3 className="text-xl font-bold text-red-800 mb-4">📢 How Live Sessions Work</h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">🔴 Live Sessions</h4>
              <p>Join live sessions in real-time to interact with instructors and other students. Sessions are marked as "LIVE" when active.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">📹 Recordings</h4>
              <p>Missed a live session? Don't worry! Recordings will be available in the "Recorded Classes" section after the session ends.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveSessions;

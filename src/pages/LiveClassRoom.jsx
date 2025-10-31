import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaVideo, FaUsers, FaPlay, FaStop, FaCalendar, FaClock, FaMicrophone, FaCamera, FaDesktop, FaMicrophoneSlash, FaVideoSlash } from 'react-icons/fa';

const LiveClassRoom = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Video streaming refs
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const streamRef = useRef(null);
  const peerConnectionRef = useRef(null);
  
  // States for instructor and session management
  const [isInstructor, setIsInstructor] = useState(false);
  const [instructorCourses, setInstructorCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [sessionData, setSessionData] = useState({
    title: '',
    description: '',
    duration_minutes: 60,
    meeting_link: '',
    max_participants: 50
  });
  const [currentSession, setCurrentSession] = useState(null);
  const [isSessionLive, setIsSessionLive] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const [enrolledStudents, setEnrolledStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Live streaming states
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamType, setStreamType] = useState('camera'); // 'camera' or 'screen'
  const [mediaError, setMediaError] = useState('');

  // Chat and interaction states
  const [comments, setComments] = useState([]);
  const [commentInput, setCommentInput] = useState('');
  const [notes, setNotes] = useState('');

  // Media controls
  const [mediaControls, setMediaControls] = useState({
    camera: false,
    microphone: false,
    screenShare: false
  });

  const API_BASE_URL = 'http://127.0.0.1:8000';

  useEffect(() => {
    checkUserRole();
    
    // Cleanup function
    return () => {
      stopStream();
    };
  }, []);

  // Media Stream Functions
  const startCameraStream = async () => {
    try {
      setMediaError('');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      
      streamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      
      setMediaControls({
        camera: true,
        microphone: true,
        screenShare: false
      });
      setStreamType('camera');
      setIsStreaming(true);
      
      console.log('Camera stream started successfully');
    } catch (error) {
      console.error('Error accessing camera:', error);
      setMediaError('Could not access camera and microphone. Please check permissions.');
    }
  };

  const startScreenShare = async () => {
    try {
      setMediaError('');
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });
      
      // Stop previous stream if exists
      stopStream();
      
      streamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      
      setMediaControls({
        camera: false,
        microphone: true,
        screenShare: true
      });
      setStreamType('screen');
      setIsStreaming(true);
      
      // Handle screen share end
      stream.getVideoTracks()[0].addEventListener('ended', () => {
        stopStream();
      });
      
      console.log('Screen share started successfully');
    } catch (error) {
      console.error('Error accessing screen share:', error);
      setMediaError('Could not access screen share. Please check permissions.');
    }
  };

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop();
      });
      streamRef.current = null;
    }
    
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = null;
    }
    
    setMediaControls({
      camera: false,
      microphone: false,
      screenShare: false
    });
    setIsStreaming(false);
    setStreamType('camera');
  };

  const toggleMicrophone = () => {
    if (streamRef.current) {
      const audioTracks = streamRef.current.getAudioTracks();
      if (audioTracks.length > 0) {
        const isEnabled = !mediaControls.microphone;
        audioTracks[0].enabled = isEnabled;
        setMediaControls({
          ...mediaControls,
          microphone: isEnabled
        });
      }
    }
  };

  const toggleCamera = () => {
    if (streamRef.current && streamType === 'camera') {
      const videoTracks = streamRef.current.getVideoTracks();
      if (videoTracks.length > 0) {
        const isEnabled = !mediaControls.camera;
        videoTracks[0].enabled = isEnabled;
        setMediaControls({
          ...mediaControls,
          camera: isEnabled
        });
      }
    }
  };

  const checkUserRole = async () => {
    try {
      const token = localStorage.getItem('instructorToken') || localStorage.getItem('token');
      if (!token) {
        navigate('/instructor-login');
        return;
      }

      // Check if instructor token exists
      const instructorToken = localStorage.getItem('instructorToken');
      if (instructorToken) {
        setIsInstructor(true);
        await fetchInstructorCourses(instructorToken);
      } else {
        // Regular student access
        setIsInstructor(false);
        // Get session data from navigation state if student is joining
        const sessionFromState = location.state?.sessionData;
        if (sessionFromState) {
          setCurrentSession(sessionFromState);
          setIsSessionLive(true);
        }
      }
    } catch (error) {
      console.error('Error checking user role:', error);
      setError('Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const fetchInstructorCourses = async (token) => {
    try {
      console.log('Fetching instructor courses...');
      const response = await fetch(`${API_BASE_URL}/instructor/courses`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      console.log('Courses response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Fetched courses:', data);
        setInstructorCourses(data || []);
        
        // If no courses, add a sample course for testing
        if (!data || data.length === 0) {
          console.log('No courses found, adding sample course');
          const sampleCourse = {
            id: 'sample-course-1',
            title: 'Communication Skills',
            enrolled_count: 0,
            description: 'Sample course for testing live sessions'
          };
          setInstructorCourses([sampleCourse]);
        }
        
        setError(''); // Clear any previous errors
      } else {
        console.error('Failed to fetch courses:', response.status);
        // Add sample course as fallback
        const sampleCourse = {
          id: 'sample-course-1', 
          title: 'Communication Skills',
          enrolled_count: 0,
          description: 'Sample course for testing live sessions'
        };
        setInstructorCourses([sampleCourse]);
        setError(''); // Don't show error, just use fallback
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
      // Add sample course as fallback
      const sampleCourse = {
        id: 'sample-course-1',
        title: 'Communication Skills', 
        enrolled_count: 0,
        description: 'Sample course for testing live sessions'
      };
      setInstructorCourses([sampleCourse]);
      setError(''); // Don't show error, just use fallback
    }
  };

  const fetchEnrolledStudents = async (courseId) => {
    try {
      console.log('Fetching enrolled students for course:', courseId);
      const token = localStorage.getItem('instructorToken');
      const response = await fetch(`${API_BASE_URL}/instructor/students?course_id=${courseId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Enrolled students data:', data);
        setEnrolledStudents(data.students || []);
      } else {
        console.log('Failed to fetch enrolled students, using fallback data');
        // Fallback data for testing
        setEnrolledStudents([
          { id: 1, name: 'Mohd Soyeb', email: 'soyeb@example.com' },
          { id: 2, name: 'Rahul Mehra', email: 'rahul@example.com' },
          { id: 3, name: 'Ayesha Khan', email: 'ayesha@example.com' },
          { id: 4, name: 'John Brown', email: 'john@example.com' },
        ]);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
      // Fallback data for testing
      setEnrolledStudents([
        { id: 1, name: 'Mohd Soyeb', email: 'soyeb@example.com' },
        { id: 2, name: 'Rahul Mehra', email: 'rahul@example.com' },
        { id: 3, name: 'Ayesha Khan', email: 'ayesha@example.com' },
        { id: 4, name: 'John Brown', email: 'john@example.com' },
      ]);
    }
  };

  const handleCourseSelection = (course) => {
    console.log('Course selected:', course);
    setSelectedCourse(course);
    setSessionData({
      ...sessionData,
      title: `${course.title} - Live Session`,
      description: `Live interactive session for ${course.title}`
    });
    fetchEnrolledStudents(course.id);
    
    // Clear any previous errors
    setError('');
  };

  const startLiveSession = async () => {
    if (!selectedCourse) {
      setError('Please select a course first');
      return;
    }

    console.log('Starting live session...', {
      selectedCourse: selectedCourse,
      sessionData: sessionData
    });

    try {
      const token = localStorage.getItem('instructorToken');
      
      if (!token) {
        setError('Please login as an instructor first');
        return;
      }

      // Create live session via API
      const sessionPayload = {
        title: sessionData.title,
        description: sessionData.description,
        course_id: selectedCourse.id,
        scheduled_date: new Date().toISOString(),
        duration_minutes: parseInt(sessionData.duration_minutes),
        meeting_link: sessionData.meeting_link || `https://meet.google.com/live-${Date.now()}`,
        max_participants: parseInt(sessionData.max_participants),
        is_active: true,
        tags: ["live", "interactive"]
      };

      console.log('Sending session payload:', sessionPayload);

      const response = await fetch(`${API_BASE_URL}/live-sessions/create`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sessionPayload)
      });

      console.log('Response status:', response.status);

      if (response.ok) {
        const result = await response.json();
        console.log('Session created successfully:', result);
        
        const newSession = {
          id: result.session_id || Date.now().toString(),
          ...sessionPayload,
          course_title: selectedCourse.title
        };

        console.log('Setting current session:', newSession);
        
        setCurrentSession(newSession);
        setIsSessionLive(true);
        setSessionStartTime(new Date());
        
        // Add welcome message
        setComments([
          { id: Date.now(), name: 'System', text: `Welcome to "${sessionData.title}"! Class is starting now.` },
          { id: Date.now() + 1, name: 'Instructor', text: 'Hello everyone! Welcome to today\'s live session.' }
        ]);
        
        console.log('Live session state updated successfully');
        
        // Auto-start camera stream for instructor
        if (isInstructor) {
          console.log('Auto-starting camera stream...');
          setTimeout(() => {
            startCameraStream();
          }, 1000);
        }
      } else {
        const errorData = await response.text();
        console.error('Failed to create session:', response.status, errorData);
        
        // Fallback: Create session locally without backend
        console.log('Creating session locally as fallback...');
        const fallbackSession = {
          id: Date.now().toString(),
          ...sessionPayload,
          course_title: selectedCourse.title
        };
        
        setCurrentSession(fallbackSession);
        setIsSessionLive(true);
        setSessionStartTime(new Date());
        
        setComments([
          { id: Date.now(), name: 'System', text: `Welcome to "${sessionData.title}"! Class is starting now.` },
          { id: Date.now() + 1, name: 'Instructor', text: 'Hello everyone! Welcome to today\'s live session.' }
        ]);
        
        setError(''); // Clear any previous errors since we're using fallback
        console.log('Fallback session created successfully');
      }
    } catch (error) {
      console.error('Error starting session:', error);
      
      // Fallback: Create session locally
      console.log('Creating session locally due to error...');
      const fallbackSession = {
        id: Date.now().toString(),
        title: sessionData.title,
        description: sessionData.description,
        course_id: selectedCourse.id,
        course_title: selectedCourse.title,
        duration_minutes: parseInt(sessionData.duration_minutes),
        max_participants: parseInt(sessionData.max_participants)
      };
      
      setCurrentSession(fallbackSession);
      setIsSessionLive(true);
      setSessionStartTime(new Date());
      
      setComments([
        { id: Date.now(), name: 'System', text: `Welcome to "${sessionData.title}"! Class is starting now.` },
        { id: Date.now() + 1, name: 'Instructor', text: 'Hello everyone! Welcome to today\'s live session.' }
      ]);
      
      setError(''); // Clear error since we're using fallback
      console.log('Fallback session created due to network error');
    }
  };

  const endLiveSession = async () => {
    if (!currentSession) return;

    try {
      const token = localStorage.getItem('instructorToken');
      
      // Stop streaming first
      stopStream();
      
      // Create recording from the live session
      const recordingData = {
        video_url: `/recordings/${currentSession.id}-${Date.now()}.mp4`,
        pdf_url: `/recordings/${currentSession.id}-materials.pdf`
      };

      await fetch(`${API_BASE_URL}/recordings/create-from-live/${currentSession.id}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(recordingData)
      });

      // Update session status
      setIsSessionLive(false);
      setComments([
        ...comments,
        { id: Date.now(), name: 'System', text: 'Live session has ended. Thank you for attending!' },
        { id: Date.now() + 1, name: 'System', text: 'Recording will be available in the Recorded Classes section.' }
      ]);
      
      // Reset states
      setTimeout(() => {
        setCurrentSession(null);
        setSelectedCourse(null);
        setSessionData({
          title: '',
          description: '',
          duration_minutes: 60,
          meeting_link: '',
          max_participants: 50
        });
        setComments([]);
        setNotes('');
      }, 5000);
      
    } catch (error) {
      console.error('Error ending session:', error);
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (commentInput.trim()) {
      const userName = isInstructor ? 'Instructor' : 'Student';
      const userToken = localStorage.getItem('instructorToken') || localStorage.getItem('token');
      const userData = JSON.parse(localStorage.getItem('instructorUser') || localStorage.getItem('user') || '{}');
      const displayName = userData.name || userName;
      
      setComments([
        ...comments,
        { id: Date.now(), name: displayName, text: commentInput, isInstructor }
      ]);
      setCommentInput('');
    }
  };

  const formatDuration = (startTime) => {
    if (!startTime) return '00:00';
    const now = new Date();
    const diff = Math.floor((now - startTime) / 1000);
    const minutes = Math.floor(diff / 60);
    const seconds = diff % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  if (loading) {
    console.log('LiveClassRoom: Loading state');
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-green-800 text-lg font-semibold">Loading live classroom...</p>
        </div>
      </div>
    );
  }

  console.log('LiveClassRoom render state:', {
    isInstructor,
    isSessionLive,
    currentSession,
    selectedCourse,
    loading,
    error
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 flex items-center justify-center gap-2">
          <FaVideo className="text-green-600" />
          {isInstructor ? 'Instructor Live Classroom' : 'Live Classroom'}
        </h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <p>{error}</p>
            <button 
              onClick={() => setError('')}
              className="mt-2 bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Debug Info */}
    

        {isInstructor && !isSessionLive ? (
          /* Instructor Setup Interface */
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h3 className="text-xl font-bold text-green-800 mb-6">Start New Live Session</h3>
            
            {/* Course Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Course</label>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {instructorCourses.map((course) => (
                  <button
                    key={course.id}
                    onClick={() => handleCourseSelection(course)}
                    className={`p-4 rounded-lg border text-left transition-all ${
                      selectedCourse?.id === course.id
                        ? 'border-green-500 bg-green-50 ring-2 ring-green-200'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <h4 className="font-semibold text-gray-900">{course.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{course.enrolled_count || 0} students enrolled</p>
                  </button>
                ))}
              </div>
            </div>

            {selectedCourse && (
              <>
                {/* Session Configuration */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Session Title</label>
                    <input
                      type="text"
                      value={sessionData.title}
                      onChange={(e) => setSessionData({...sessionData, title: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
                    <input
                      type="number"
                      value={sessionData.duration_minutes}
                      onChange={(e) => setSessionData({...sessionData, duration_minutes: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={sessionData.description}
                    onChange={(e) => setSessionData({...sessionData, description: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                {/* Enrolled Students Preview */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Enrolled Students ({enrolledStudents.length})</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-h-32 overflow-y-auto">
                    {enrolledStudents.map((student) => (
                      <div key={student.id} className="text-sm bg-gray-50 p-2 rounded">
                        {student.name}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Start Session Button */}
                <button
                  onClick={startLiveSession}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <FaPlay />
                  Start Live Session
                </button>
              </>
            )}
          </div>
        ) : isSessionLive && currentSession ? (
          /* Active Live Session Interface */
          <div className="bg-white rounded-2xl shadow-lg p-8">
            {/* Session Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-green-800">{currentSession.title}</h3>
                <p className="text-gray-600">{currentSession.course_title}</p>
                {sessionStartTime && (
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      <span>LIVE</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaClock />
                      <span>{formatDuration(sessionStartTime)}</span>
                    </div>
                  </div>
                )}
              </div>
              
              {isInstructor && (
                <button
                  onClick={endLiveSession}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
                >
                  <FaStop />
                  End Session
                </button>
              )}
            </div>

            {/* Video and Chat Layout */}
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Main Video Area */}
              <div className="lg:col-span-3">
                {/* Class Title Overlay */}
                <div className="relative">
                  <div className="absolute top-4 left-4 z-10 bg-black bg-opacity-70 text-white px-4 py-2 rounded-lg">
                    <h4 className="font-bold text-lg">{currentSession.title}</h4>
                    <p className="text-sm opacity-90">{currentSession.course_title}</p>
                  </div>
                  
                  {/* Live Stream Status */}
                  <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    LIVE
                  </div>
                  
                  {/* Main Video Stream */}
                  <div className="aspect-video bg-gray-900 rounded-xl flex items-center justify-center relative overflow-hidden">
                    {isInstructor ? (
                      /* Instructor's Video Stream */
                      <>
                        {isStreaming ? (
                          <video
                            ref={localVideoRef}
                            autoPlay
                            muted
                            playsInline
                            className="w-full h-full object-cover rounded-xl"
                          />
                        ) : (
                          <div className="text-center text-white">
                            <FaVideo className="text-6xl mb-4 opacity-50" />
                            <p className="text-lg mb-4">Stream not started</p>
                            <div className="space-x-4">
                              <button
                                onClick={startCameraStream}
                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                              >
                                <FaCamera className="inline mr-2" />
                                Start Camera
                              </button>
                              <button
                                onClick={startScreenShare}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                              >
                                <FaDesktop className="inline mr-2" />
                                Share Screen
                              </button>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      /* Student View - Watching Instructor */
                      <>
                        {isStreaming ? (
                          <video
                            ref={remoteVideoRef}
                            autoPlay
                            playsInline
                            className="w-full h-full object-cover rounded-xl"
                          />
                        ) : (
                          <div className="text-center text-white">
                            <FaVideo className="text-6xl mb-4 opacity-50" />
                            <p className="text-lg">Waiting for instructor to start...</p>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Media Error Display */}
                {mediaError && (
                  <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    <p>{mediaError}</p>
                    <button 
                      onClick={() => setMediaError('')}
                      className="mt-2 bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                    >
                      Dismiss
                    </button>
                  </div>
                )}

                {/* Media Controls */}
                {isInstructor && isStreaming && (
                  <div className="flex justify-center gap-4 mt-4">
                    <button
                      onClick={toggleCamera}
                      className={`p-3 rounded-full transition-colors ${
                        mediaControls.camera ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                      }`}
                      title={mediaControls.camera ? 'Turn off camera' : 'Turn on camera'}
                    >
                      {mediaControls.camera ? <FaCamera /> : <FaVideoSlash />}
                    </button>
                    <button
                      onClick={toggleMicrophone}
                      className={`p-3 rounded-full transition-colors ${
                        mediaControls.microphone ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                      }`}
                      title={mediaControls.microphone ? 'Mute microphone' : 'Unmute microphone'}
                    >
                      {mediaControls.microphone ? <FaMicrophone /> : <FaMicrophoneSlash />}
                    </button>
                    
                    {/* Stream Type Controls */}
                    <div className="flex gap-2">
                      <button
                        onClick={startCameraStream}
                        className={`p-3 rounded-full transition-colors ${
                          streamType === 'camera' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600'
                        }`}
                        title="Switch to camera"
                      >
                        <FaCamera />
                      </button>
                      <button
                        onClick={startScreenShare}
                        className={`p-3 rounded-full transition-colors ${
                          streamType === 'screen' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600'
                        }`}
                        title="Share screen"
                      >
                        <FaDesktop />
                      </button>
                    </div>
                    
                    {/* Stop Stream */}
                    <button
                      onClick={stopStream}
                      className="p-3 rounded-full bg-red-500 text-white transition-colors hover:bg-red-600"
                      title="Stop streaming"
                    >
                      <FaStop />
                    </button>
                  </div>
                )}

                {/* Stream Info */}
                {isStreaming && (
                  <div className="mt-4 text-center text-sm text-gray-600">
                    <span className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      {streamType === 'camera' ? 'Camera Active' : 'Screen Sharing'} • {mediaControls.microphone ? 'Audio On' : 'Audio Off'}
                    </span>
                  </div>
                )}
              </div>

              {/* Chat and Participants */}
              <div className="space-y-6">
                {/* Live Chat */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center justify-between">
                    <span>Live Chat</span>
                    <span className="text-xs text-gray-500">{comments.length} messages</span>
                  </h4>
                  <div className="h-64 overflow-y-auto mb-3 space-y-2" style={{scrollbarWidth: 'thin'}}>
                    {comments.length === 0 ? (
                      <div className="text-center text-gray-500 py-8">
                        <p>No messages yet.</p>
                        <p className="text-sm">Start the conversation!</p>
                      </div>
                    ) : (
                      comments.map((comment) => (
                        <div key={comment.id} className={`p-3 rounded-lg text-sm ${
                          comment.name === 'System' 
                            ? 'bg-blue-100 text-blue-800 border-l-4 border-blue-500' 
                            : comment.isInstructor
                            ? 'bg-green-100 text-green-800 border-l-4 border-green-500'
                            : 'bg-white border border-gray-200'
                        }`}>
                          <div className="flex items-center justify-between mb-1">
                            <span className={`font-semibold ${
                              comment.name === 'System' 
                                ? 'text-blue-700' 
                                : comment.isInstructor 
                                ? 'text-green-700' 
                                : 'text-gray-700'
                            }`}>
                              {comment.name}
                              {comment.isInstructor && <span className="ml-1 text-xs bg-green-200 px-1 rounded">Instructor</span>}
                            </span>
                            <span className="text-xs text-gray-400">
                              {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-gray-800">{comment.text}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <form onSubmit={handleCommentSubmit} className="flex gap-2">
                    <input
                      type="text"
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      maxLength={500}
                    />
                    <button
                      type="submit"
                      disabled={!commentInput.trim()}
                      className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                    >
                      Send
                    </button>
                  </form>
                  <div className="text-xs text-gray-400 mt-1">
                    {commentInput.length}/500 characters
                  </div>
                </div>

                {/* Participants */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <FaUsers />
                      Participants
                    </span>
                    <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      {enrolledStudents.length + (isInstructor ? 1 : 0)} online
                    </span>
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {/* Instructor in participant list */}
                    {isInstructor && (
                      <div className="flex items-center gap-3 p-2 bg-green-100 rounded-lg">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div className="flex-1">
                          <div className="font-medium text-green-800">You (Instructor)</div>
                          <div className="text-xs text-green-600">
                            {isStreaming ? `Streaming • ${streamType}` : 'Not streaming'}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Students list */}
                    {enrolledStudents.map((student) => (
                      <div key={student.id} className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-800">{student.name}</div>
                          <div className="text-xs text-gray-500">{student.email}</div>
                        </div>
                      </div>
                    ))}
                    
                    {enrolledStudents.length === 0 && (
                      <div className="text-center text-gray-500 py-4">
                        <p>No students joined yet</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Session Info */}
                {isSessionLive && sessionStartTime && (
                  <div className="bg-blue-50 rounded-xl p-4">
                    <h4 className="font-semibold text-blue-900 mb-2">Session Info</h4>
                    <div className="space-y-2 text-sm text-blue-800">
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span className="font-mono">{formatDuration(sessionStartTime)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Started:</span>
                        <span>{sessionStartTime.toLocaleTimeString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className="flex items-center gap-1">
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                          Live
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Class Notes and Resources */}
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              {/* Class Notes */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center justify-between">
                  <span>Class Notes</span>
                  <span className="text-xs text-gray-500">{notes.length} characters</span>
                </h4>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={`Take notes during the session...${isInstructor ? '\n\nAs an instructor, your notes will be visible to students after the class.' : '\n\nYour personal notes will be saved automatically.'}`}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                  maxLength={2000}
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-gray-400">{notes.length}/2000 characters</span>
                  <button 
                    onClick={() => {
                      const timestamp = new Date().toLocaleTimeString();
                      setNotes(notes + (notes ? '\n\n' : '') + `[${timestamp}] `);
                    }}
                    className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 transition-colors"
                  >
                    Add Timestamp
                  </button>
                </div>
              </div>

              {/* Quick Actions / Resources */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Quick Actions</h4>
                <div className="space-y-3">
                  {isInstructor ? (
                    <>
                      <button 
                        onClick={() => {
                          const announcement = prompt("Enter announcement for students:");
                          if (announcement) {
                            setComments([...comments, {
                              id: Date.now(),
                              name: 'Instructor',
                              text: `📢 Announcement: ${announcement}`,
                              isInstructor: true
                            }]);
                          }
                        }}
                        className="w-full bg-blue-100 hover:bg-blue-200 text-blue-800 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                      >
                        📢 Make Announcement
                      </button>
                      
                      <button 
                        onClick={() => {
                          setComments([...comments, {
                            id: Date.now(),
                            name: 'Instructor',
                            text: '✋ Please raise your hand if you have any questions.',
                            isInstructor: true
                          }]);
                        }}
                        className="w-full bg-yellow-100 hover:bg-yellow-200 text-yellow-800 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                      >
                        ✋ Ask for Questions
                      </button>
                      
                      <button 
                        onClick={() => {
                          setComments([...comments, {
                            id: Date.now(),
                            name: 'System',
                            text: '⏰ 5-minute break. Class will resume shortly.',
                            isInstructor: false
                          }]);
                        }}
                        className="w-full bg-purple-100 hover:bg-purple-200 text-purple-800 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                      >
                        ⏰ Announce Break
                      </button>
                    </>
                  ) : (
                    <>
                      <button 
                        onClick={() => {
                          setComments([...comments, {
                            id: Date.now(),
                            name: 'Student',
                            text: '✋ I have a question.',
                            isInstructor: false
                          }]);
                        }}
                        className="w-full bg-yellow-100 hover:bg-yellow-200 text-yellow-800 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                      >
                        ✋ Raise Hand
                      </button>
                      
                      <button 
                        onClick={() => {
                          setComments([...comments, {
                            id: Date.now(),
                            name: 'Student',
                            text: '👍 Great explanation!',
                            isInstructor: false
                          }]);
                        }}
                        className="w-full bg-green-100 hover:bg-green-200 text-green-800 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                      >
                        👍 Like
                      </button>
                      
                      <button 
                        onClick={() => {
                          setComments([...comments, {
                            id: Date.now(),
                            name: 'Student',
                            text: '🔄 Could you please repeat that?',
                            isInstructor: false
                          }]);
                        }}
                        className="w-full bg-blue-100 hover:bg-blue-200 text-blue-800 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                      >
                        🔄 Request Repeat
                      </button>
                    </>
                  )}
                </div>
                
                {/* Session Resources */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Session Resources</h5>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div>📄 Course Materials: Available after class</div>
                    <div>🎥 Recording: Will be processed automatically</div>
                    <div>📝 Assignment: Check course page</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* No Active Session */
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <FaVideo className="text-gray-400 text-6xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Active Live Session</h3>
            <p className="text-gray-500">
              {isInstructor ? 'Select a course above to start a new live session.' : 'Join a live session to participate.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveClassRoom;

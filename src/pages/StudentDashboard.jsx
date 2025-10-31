import { useState, useEffect } from 'react';
import { FaBook, FaCertificate, FaChalkboardTeacher, FaClipboardList, FaSignInAlt, FaUserGraduate, FaKey } from 'react-icons/fa';
import { Link } from 'react-router-dom';

// API Base URL - Update this to match your backend
const API_BASE_URL = 'http://127.0.0.1:8000';

const StudentDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showRegister, setShowRegister] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '' });
  const [registerError, setRegisterError] = useState('');
  const [loading, setLoading] = useState(false);
  const [authToken, setAuthToken] = useState('');
  const [dashboardStats, setDashboardStats] = useState({
    total_courses: 0,
    completed_courses: 0,
    active_assignments: 0,
    quizzes_due: 0,
    certificates_earned: 0
  });
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [myCourses, setMyCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(false);
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });
  const [liveSessionsLoading, setLiveSessionsLoading] = useState(false);
  const [liveSessions, setLiveSessions] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [certificatesLoading, setCertificatesLoading] = useState(false);
  const [supportForm, setSupportForm] = useState({ subject: '', message: '' });
  const [isSubmittingTicket, setIsSubmittingTicket] = useState(false);
  const [ticketMessage, setTicketMessage] = useState('');

  // Function to decode JWT token and extract user info
  const getUserInfoFromToken = (token) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      console.log('JWT Payload:', payload); // Debug log
      
      const userInfo = {
        name: payload.name || payload.username || payload.full_name || 'Student',
        email: payload.email || '',
        user_id: payload.user_id || payload.sub || '',
        role: payload.role || 'student'
      };
      
      console.log('Extracted user info:', userInfo); // Debug log
      return userInfo;
    } catch (error) {
      console.error('Error decoding token:', error);
      return { name: 'Student', email: '', user_id: '', role: 'student' };
    }
  };

  // Create dynamic stats array using real data
  const stats = [
    {
      id: 1,
      label: 'Courses Enrolled',
      value: dashboardStats.total_courses,
      icon: <FaBook className="text-green-600 text-2xl" />,
    },
    {
      id: 2,
      label: 'Active Assignments',
      value: dashboardStats.active_assignments,
      icon: <FaClipboardList className="text-blue-600 text-2xl" />,
    },
    {
      id: 3,
      label: 'Certificates Earned',
      value: dashboardStats.certificates_earned,
      icon: <FaCertificate className="text-yellow-500 text-2xl" />,
    },
    {
      id: 4,
      label: 'Quizzes Due',
      value: dashboardStats.quizzes_due,
      icon: <FaChalkboardTeacher className="text-purple-600 text-2xl" />,
    },
  ];

  // Function to fetch dashboard statistics
  const fetchDashboardStats = async (token) => {
    setDashboardLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/dashboard/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setDashboardStats(data);
      } else {
        console.error('Failed to fetch dashboard stats:', response.statusText);
        // Log the full response for debugging
        const errorText = await response.text();
        console.error('Response body:', errorText);
      }
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setDashboardLoading(false);
    }
  };

  // Function to fetch upcoming live sessions
  const fetchLiveSessions = async (token) => {
    setLiveSessionsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/dashboard/upcoming-live-sessions`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setLiveSessions(data.live_sessions || []);
        console.log('Fetched live sessions:', data.live_sessions);
      } else {
        console.error('Failed to fetch live sessions:', response.statusText);
        const errorText = await response.text();
        console.error('Response body:', errorText);
        // Set fallback static data if API fails
        setLiveSessions([
          {
            id: "1",
            title: "IELTS Speaking Practice",
            course_title: "IELTS Preparation",
            instructor_name: "Ms. Patel",
            scheduled_date: "2025-08-02T19:00:00Z",
            duration_minutes: 60,
            meeting_link: "https://meet.example.com/ielts-speaking",
            status: "upcoming"
          },
          {
            id: "2",
            title: "Business Email Writing",
            course_title: "Business English Communication",
            instructor_name: "Mr. Brown",
            scheduled_date: "2025-08-03T18:00:00Z",
            duration_minutes: 90,
            meeting_link: "https://meet.example.com/business-email",
            status: "upcoming"
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching live sessions:', error);
      // Set fallback static data if API fails
      setLiveSessions([
        {
          id: "1",
          title: "IELTS Speaking Practice",
          course_title: "IELTS Preparation",
          instructor_name: "Ms. Patel",
          scheduled_date: "2025-08-02T19:00:00Z",
          duration_minutes: 60,
          meeting_link: "https://meet.example.com/ielts-speaking",
          status: "upcoming"
        },
        {
          id: "2",
          title: "Business Email Writing",
          course_title: "Business English Communication",
          instructor_name: "Mr. Brown",
          scheduled_date: "2025-08-03T18:00:00Z",
          duration_minutes: 90,
          meeting_link: "https://meet.example.com/business-email",
          status: "upcoming"
        }
      ]);
    } finally {
      setLiveSessionsLoading(false);
    }
  };

  // Function to format date for display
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

  // Function to fetch student certificates
  const fetchCertificates = async (token) => {
    setCertificatesLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/certificates/my-certificates`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setCertificates(data || []);
        console.log('Fetched certificates:', data);
      } else {
        console.error('Failed to fetch certificates:', response.statusText);
        const errorText = await response.text();
        console.error('Response body:', errorText);
        // Set fallback data if API fails
        setCertificates([]);
      }
    } catch (error) {
      console.error('Error fetching certificates:', error);
      setCertificates([]);
    } finally {
      setCertificatesLoading(false);
    }
  };

  // Function to download a certificate
  const handleDownloadCertificate = async (certificateId, courseName) => {
    try {
      const response = await fetch(`${API_BASE_URL}/certificates/download/${certificateId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        
        // Create a temporary link to download the certificate
        if (data.download_url) {
          const link = document.createElement('a');
          link.href = data.download_url;
          
          // Handle different types of download URLs
          if (data.download_url.startsWith('data:')) {
            // For data URLs (temporary text certificates)
            link.download = `${data.certificate_name || courseName + ' Certificate'}.txt`;
          } else {
            // For regular file URLs
            link.download = `${data.certificate_name || courseName + ' Certificate'}.pdf`;
          }
          
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          alert('Certificate download not available');
        }
      } else {
        const errorText = await response.text();
        console.error('Download failed:', errorText);
        alert('Failed to download certificate. Please try again.');
      }
    } catch (error) {
      console.error('Error downloading certificate:', error);
      alert('Network error. Please check your connection and try again.');
    }
  };

  // Function to view certificate (open in new tab)
  const handleViewCertificate = async (certificateId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/certificates/download/${certificateId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        
        if (data.download_url) {
          if (data.download_url.startsWith('data:')) {
            // For data URLs, create a blob and open it
            if (data.certificate_content) {
              const blob = new Blob([data.certificate_content], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              window.open(url, '_blank');
              // Clean up the URL after a short delay
              setTimeout(() => URL.revokeObjectURL(url), 1000);
            } else {
              window.open(data.download_url, '_blank');
            }
          } else {
            // For regular URLs
            window.open(data.download_url, '_blank');
          }
        } else {
          alert('Certificate view not available');
        }
      } else {
        const errorText = await response.text();
        console.error('View failed:', errorText);
        alert('Failed to view certificate. Please try again.');
      }
    } catch (error) {
      console.error('Error viewing certificate:', error);
      alert('Network error. Please check your connection and try again.');
    }
  };

  // Function to handle support form input changes
  const handleSupportInput = (e) => {
    setSupportForm({ ...supportForm, [e.target.name]: e.target.value });
  };

  // Function to show ticket messages
  const showTicketMessage = (message) => {
    setTicketMessage(message);
    setTimeout(() => setTicketMessage(''), 5000); // Clear message after 5 seconds
  };

  // Function to handle support ticket submission
  const handleSupportSubmit = async (event) => {
    event.preventDefault();
    
    if (!supportForm.subject || !supportForm.message) {
      showTicketMessage('Please fill in both subject and message fields.');
      return;
    }

    setIsSubmittingTicket(true);

    try {
      const formData = new FormData();
      formData.append("access_key", "88ed6c33-c6b5-43b7-bcc5-8dc00748c544");
      formData.append("subject", `Support Ticket: ${supportForm.subject}`);
      formData.append("message", `
Student Support Ticket

Student Name: ${userInfo.name || 'Unknown'}
Student Email: ${userInfo.email || 'Unknown'}
Subject: ${supportForm.subject}

Message:
${supportForm.message}

---
Sent from Yunus LMS Student Dashboard
      `);
      formData.append("from_name", userInfo.name || 'LMS Student');
      formData.append("reply_to", userInfo.email || 'noreply@example.com');

      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      }).then((res) => res.json());

      if (res.success) {
        console.log("Support ticket sent successfully", res);
        showTicketMessage(`✅ Support ticket submitted successfully! Thank you ${userInfo.name || 'Student'}! Your ticket has been sent to mohdsoyeb002@gmail.com. We'll get back to you soon!`);
        setSupportForm({ subject: '', message: '' });
      } else {
        throw new Error('Web3Forms submission failed');
      }

    } catch (error) {
      console.error('Support ticket sending failed:', error);
      
      // Create mailto link as fallback
      const subject = encodeURIComponent(`Support Ticket: ${supportForm.subject}`);
      const body = encodeURIComponent(`Student Name: ${userInfo.name || 'Unknown'}\nStudent Email: ${userInfo.email || 'Unknown'}\nSubject: ${supportForm.subject}\n\nMessage:\n${supportForm.message}\n\n---\nSent from Yunus LMS Student Dashboard`);
      const mailtoLink = `mailto:mohdsoyeb002@gmail.com?subject=${subject}&body=${body}`;
      
      showTicketMessage(`📧 Automatic sending failed. Please send your ticket directly to: mohdsoyeb002@gmail.com\n\nYour email client will open automatically in 2 seconds.`);
      
      // Automatically open email client after 2 seconds
      setTimeout(() => {
        window.location.href = mailtoLink;
      }, 2000);
    } finally {
      setIsSubmittingTicket(false);
    }
  };

  // Function to handle joining a live session
  const handleJoinSession = (session) => {
    // Open the meeting link in a new tab
    if (session.meeting_link) {
      window.open(session.meeting_link, '_blank');
    } else {
      alert('Meeting link not available for this session.');
    }
  };

  const fetchMyCourses = async (token) => {
    setCoursesLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/dashboard/my-courses`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setMyCourses(data.courses || []);
        console.log('Fetched enrolled courses:', data.courses);
      } else {
        console.error('Failed to fetch enrolled courses:', response.statusText);
        const errorText = await response.text();
        console.error('Response body:', errorText);
        // Set fallback static data if API fails
        setMyCourses([
          {
            id: "1",
            title: "Spoken English Mastery",
            instructor_name: "Ms. Johnson",
            status: "Ongoing",
            progress: 65
          },
          {
            id: "2", 
            title: "IELTS Preparation",
            instructor_name: "Ms. Patel",
            status: "Just Started",
            progress: 20
          },
          {
            id: "3",
            title: "Business English Communication", 
            instructor_name: "Mr. Brown",
            status: "Completed",
            progress: 100
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching enrolled courses:', error);
      // Set fallback static data if API fails
      setMyCourses([
        {
          id: "1",
          title: "Spoken English Mastery",
          instructor_name: "Ms. Johnson", 
          status: "Ongoing",
          progress: 65
        },
        {
          id: "2",
          title: "IELTS Preparation",
          instructor_name: "Ms. Patel",
          status: "Just Started", 
          progress: 20
        },
        {
          id: "3",
          title: "Business English Communication",
          instructor_name: "Mr. Brown",
          status: "Completed",
          progress: 100
        }
      ]);
    } finally {
      setCoursesLoading(false);
    }
  };

  // Check for existing auth token on component mount
  useEffect(() => {
    // Check both possible token keys for compatibility
    const storedToken = localStorage.getItem('token') || localStorage.getItem('authToken');
    if (storedToken) {
      setAuthToken(storedToken);
      setIsLoggedIn(true);
      
      // Extract user info from token
      const userInfo = getUserInfoFromToken(storedToken);
      console.log('Setting user info from stored token:', userInfo); // Debug log
      setUserInfo(userInfo);
      
      // Fetch dashboard statistics after successful login
      fetchDashboardStats(storedToken);
      fetchMyCourses(storedToken);
      fetchLiveSessions(storedToken);
      fetchCertificates(storedToken);
    }
  }, []);

  const handleInput = e => setForm({ ...form, [e.target.name]: e.target.value });
  
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('All fields required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Login successful
        setAuthToken(data.access_token);
        setIsLoggedIn(true);
        setError('');
        
        // Extract user info from token
        const userInfo = getUserInfoFromToken(data.access_token);
        console.log('Setting user info from login:', userInfo); // Debug log
        setUserInfo(userInfo);
        
        // Store token in localStorage for persistence (using 'token' key to match MyCourses component)
        localStorage.setItem('token', data.access_token);  // Changed from 'authToken' to 'token'
        localStorage.setItem('authToken', data.access_token);  // Keep both for compatibility
        localStorage.setItem('refreshToken', data.refresh_token);
        
        // Fetch dashboard statistics after successful login
        fetchDashboardStats(data.access_token);
        fetchMyCourses(data.access_token);
        fetchLiveSessions(data.access_token);
        fetchCertificates(data.access_token);
      } else {
        // Login failed
        setError(data.detail || 'Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterInput = e => setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!registerForm.name || !registerForm.email || !registerForm.password) {
      setRegisterError('All fields required');
      return;
    }

    if (registerForm.password.length < 6) {
      setRegisterError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    setRegisterError('');

    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: registerForm.name,
          email: registerForm.email,
          password: registerForm.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Registration successful
        setShowRegister(false);
        setRegisterError('');
        setRegisterForm({ name: '', email: '', password: '' });
        setError('Registration successful! Please login with your credentials.');
      } else {
        // Registration failed
        setRegisterError(data.detail || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      setRegisterError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = () => {
    alert('Register with Google (demo)');
  };
  const handleFacebookRegister = () => {
    alert('Register with Facebook (demo)');
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotPasswordEmail) {
      setError('Please enter your email address');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(forgotPasswordEmail)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: forgotPasswordEmail,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Password reset request successful
        setResetMessage('Password reset link has been sent to your email!');
        setError('');
        
        // Reset form and close modal after 3 seconds
        setTimeout(() => {
          setShowForgotPassword(false);
          setResetMessage('');
          setForgotPasswordEmail('');
          setShowRegister(false);
        }, 3000);
      } else {
        // Password reset request failed
        setError(data.detail || 'Failed to send reset link. Please try again.');
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleForgotPassword = () => {
    setShowForgotPassword(!showForgotPassword);
    setShowRegister(false);
    setError('');
    setResetMessage('');
    setForgotPasswordEmail('');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setForm({ email: '', password: '' });
    setError('');
    setShowRegister(false);
    setShowForgotPassword(false);
    setResetMessage('');
    setForgotPasswordEmail('');
    setAuthToken('');
    setUserInfo({ name: '', email: '' });
    setDashboardStats({
      total_courses: 0,
      completed_courses: 0,
      active_assignments: 0,
      quizzes_due: 0,
      certificates_earned: 0
    });
    setMyCourses([]);
    setLiveSessions([]);
    setCertificates([]);
    
    // Clear stored tokens (both keys for compatibility)
    localStorage.removeItem('token');        // New key for MyCourses compatibility
    localStorage.removeItem('authToken');    // Original key
    localStorage.removeItem('refreshToken');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-400">
          {!showRegister && !showForgotPassword ? (
            // Login Form
            <>
              <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
                <FaUserGraduate className="mr-2" /> Student Login
              </h2>
              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                  value={form.email}
                  onChange={handleInput}
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                  value={form.password}
                  onChange={handleInput}
                />
                {error && <div className="text-red-500 text-sm text-center">{error}</div>}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-2 rounded transition"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Logging in...
                    </span>
                  ) : (
                    <>
                      <FaSignInAlt className="inline mr-1" /> Login
                    </>
                  )}
                </button>
              </form>
              
              {/* Forgot Password Link */}
              <div className="mt-6 text-center border-t border-gray-200 pt-4">
                <p className="text-gray-500 text-xs mb-2">Don't remember your password?</p>
                <button
                  type="button"
                  onClick={toggleForgotPassword}
                  className="text-green-600 hover:text-green-800 text-sm font-medium hover:underline transition-colors duration-200 bg-green-50 px-3 py-1 rounded"
                >
                  <FaKey className="inline mr-1" /> Forgot Password?
                </button>
              </div>
              
              {/* Register Link */}
              <div className="text-center mt-4">
                <span className="text-gray-600">Don't have an account?</span>
                <button
                  type="button"
                  className="ml-2 text-blue-600 font-semibold hover:underline"
                  onClick={() => setShowRegister(true)}
                >
                  Register
                </button>
              </div>
            </>
          ) : showForgotPassword ? (
            // Forgot Password Form
            <>
              <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
                <FaKey className="mr-2" /> Reset Password
              </h2>
              <p className="text-gray-600 text-center mb-6 text-sm">
                Enter your email address and we'll send you a link to reset your password.
              </p>
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                  value={forgotPasswordEmail}
                  onChange={(e) => setForgotPasswordEmail(e.target.value)}
                />
                {error && <div className="text-red-500 text-sm text-center">{error}</div>}
                {resetMessage && <div className="text-green-600 text-sm text-center">{resetMessage}</div>}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-2 rounded transition"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending reset link...
                    </span>
                  ) : (
                    <>
                      <FaKey className="inline mr-1" /> Send Reset Link
                    </>
                  )}
                </button>
              </form>
              
              {/* Back to Login Link */}
              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={toggleForgotPassword}
                  className="text-green-600 hover:text-green-800 text-sm font-medium hover:underline transition"
                >
                  <FaSignInAlt className="inline mr-1" /> Back to Login
                </button>
              </div>
            </>
          ) : (
            // Registration Form
            <>
              <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
                <FaUserGraduate className="mr-2" /> Student Registration
              </h2>
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                  value={registerForm.name}
                  onChange={handleRegisterInput}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                  value={registerForm.email}
                  onChange={handleRegisterInput}
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                  value={registerForm.password}
                  onChange={handleRegisterInput}
                />
                {registerError && <div className="text-red-500 text-sm text-center">{registerError}</div>}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-2 rounded transition"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Registering...
                    </span>
                  ) : (
                    'Register'
                  )}
                </button>
              </form>
              <div className="flex flex-col gap-3 mt-6">
                <button onClick={handleGoogleRegister} type="button" className="w-full py-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded flex items-center justify-center gap-2 transition">
                  <span className="mr-2">G</span> Register with Google
                </button>
                <button onClick={handleFacebookRegister} type="button" className="w-full py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded flex items-center justify-center gap-2 transition">
                  <span className="mr-2">f</span> Register with Facebook
                </button>
              </div>
              <div className="text-center mt-4">
                <span className="text-gray-600">Already have an account?</span>
                <button
                  type="button"
                  className="ml-2 text-green-600 font-semibold hover:underline"
                  onClick={() => {
                    setShowRegister(false);
                    setShowForgotPassword(false);
                  }}
                >
                  Login
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => {
              fetchDashboardStats(authToken);
              fetchMyCourses(authToken);
              fetchLiveSessions(authToken);
              fetchCertificates(authToken);
            }}
            disabled={dashboardLoading || coursesLoading || liveSessionsLoading || certificatesLoading}
            className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded shadow transition flex items-center"
          >
            {(dashboardLoading || coursesLoading || liveSessionsLoading || certificatesLoading) ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Refreshing...
              </>
            ) : (
              'Refresh Stats'
            )}
          </button>
          <button
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded shadow transition"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
        
        {/* Welcome Message */}
      
        
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">
          👩‍🎓 {userInfo.name && userInfo.name !== '' ? `${userInfo.name}'s Dashboard` : 'Student Dashboard'}
        </h2>
        
     

        {/* Stats Overview */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 justify-center mb-12">
          {stats.map(stat => (
            <div
              key={stat.id}
              className="bg-white border border-green-100 p-8 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold text-green-900 mb-1">
                {dashboardLoading ? (
                  <div className="animate-pulse bg-gray-200 h-8 w-12 rounded"></div>
                ) : (
                  stat.value
                )}
              </div>
              <div className="text-base text-gray-600 text-center font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* My Courses */}
        <div className="bg-white rounded-2xl shadow-lg border border-green-100 mb-10 p-8">
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-green-700">My Courses</h3>
            <div className="flex flex-wrap gap-3">
              <Link to="/my-courses">
                <button className="bg-green-600 hover:bg-green-500 text-white font-semibold px-4 py-2 rounded shadow transition">
                  My Courses
                </button>
              </Link>
              <Link to="/Submit-Assign">
                <button className="bg-green-600 hover:bg-green-500 text-white font-semibold px-4 py-2 rounded shadow transition">
                  Submit Assignment
                </button>
              </Link>
              <Link to="/take-quiz">
                <button className="bg-green-600 hover:bg-green-500 text-white font-semibold px-4 py-2 rounded shadow transition">
                  Take Quiz
                </button>
              </Link>
              
              <Link to="/recording">
                <button className="bg-green-600 hover:bg-green-500 text-white font-semibold px-4 py-2 rounded shadow transition">
                  Recorded Classes
                </button>
              </Link>
            </div>
          </div>
          
          {coursesLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex justify-between items-center animate-pulse">
                  <div className="bg-gray-200 h-4 w-48 rounded"></div>
                  <div className="bg-gray-200 h-6 w-20 rounded"></div>
                </div>
              ))}
            </div>
          ) : myCourses.length > 0 ? (
            <ul className="space-y-3">
              {myCourses.map((course) => (
                <li key={course.id} className="flex justify-between items-center">
                  <div className="flex-1">
                    <span className="font-medium text-green-900">{course.title}</span>
                    {course.instructor_name && (
                      <div className="text-sm text-gray-600">
                        Instructor: {course.instructor_name}
                      </div>
                    )}
                    {course.progress !== undefined && (
                      <div className="text-xs text-gray-500 mt-1">
                        Progress: {course.progress}%
                      </div>
                    )}
                  </div>
                  <span 
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      course.status === 'Completed' 
                        ? 'bg-green-100 text-green-700'
                        : course.status === 'Ongoing'
                        ? 'bg-blue-100 text-blue-700'
                        : course.status === 'Just Started'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {course.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p className="text-lg font-medium mb-2">No courses enrolled yet</p>
              <p className="text-sm">Browse and enroll in courses to see them here!</p>
              <Link to="/browse">
                <button className="mt-4 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded shadow transition">
                  Browse Courses
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Upcoming Live Classes */}
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-blue-700 mb-6">Upcoming Live Classes</h3>
          
          {liveSessionsLoading ? (
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="flex justify-between items-center animate-pulse">
                  <div className="flex-1">
                    <div className="bg-gray-200 h-4 w-48 rounded mb-2"></div>
                    <div className="bg-gray-200 h-3 w-32 rounded"></div>
                  </div>
                  <div className="bg-gray-200 h-8 w-16 rounded"></div>
                </div>
              ))}
            </div>
          ) : liveSessions.length > 0 ? (
            <ul className="space-y-3">
              {liveSessions.map((session) => (
                <li key={session.id} className="flex justify-between items-center">
                  <div className="flex-1">
                    <span className="font-medium text-blue-900">{session.title}</span>
                    <div className="text-sm text-gray-600">
                      Course: {session.course_title}
                    </div>
                    <div className="text-sm text-gray-600">
                      Instructor: {session.instructor_name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatSessionDate(session.scheduled_date)}
                    </div>
                  </div>
                  <button 
                    onClick={() => handleJoinSession(session)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded transition"
                  >
                    Join
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p className="text-lg font-medium mb-2">No upcoming live classes</p>
              <p className="text-sm">Live sessions will appear here when scheduled!</p>
              <Link 
                to="/live-class" 
                className="inline-block mt-3 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
              >
                View All Live Sessions
              </Link>
            </div>
          )}
        </div>

        {/* Progress Report */}
        {/* <div className="bg-white rounded-2xl shadow-lg border border-yellow-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-yellow-700 mb-6">Progress Report</h3>
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <div className="font-medium text-gray-700 mb-2">Course Completion</div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <div 
                  className="bg-green-500 h-4 rounded-full transition-all duration-500" 
                  style={{ 
                    width: dashboardStats.total_courses > 0 
                      ? `${Math.round((dashboardStats.completed_courses / dashboardStats.total_courses) * 100)}%`
                      : '0%'
                  }}
                ></div>
              </div>
              <div className="text-sm text-gray-500">
                {dashboardLoading ? (
                  <div className="animate-pulse bg-gray-200 h-4 w-20 rounded"></div>
                ) : (
                  `${dashboardStats.completed_courses} of ${dashboardStats.total_courses} completed`
                )}
              </div>
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-700 mb-2">Active Assignments</div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <div 
                  className="bg-blue-500 h-4 rounded-full transition-all duration-500" 
                  style={{ 
                    width: dashboardStats.active_assignments > 0 ? '60%' : '0%'
                  }}
                ></div>
              </div>
              <div className="text-sm text-gray-500">
                {dashboardLoading ? (
                  <div className="animate-pulse bg-gray-200 h-4 w-20 rounded"></div>
                ) : (
                  `${dashboardStats.active_assignments} pending assignments`
                )}
              </div>
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-700 mb-2">Quizzes Due</div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <div 
                  className="bg-purple-500 h-4 rounded-full transition-all duration-500" 
                  style={{ 
                    width: dashboardStats.quizzes_due > 0 ? '40%' : '0%'
                  }}
                ></div>
              </div>
              <div className="text-sm text-gray-500">
                {dashboardLoading ? (
                  <div className="animate-pulse bg-gray-200 h-4 w-20 rounded"></div>
                ) : (
                  `${dashboardStats.quizzes_due} quizzes pending`
                )}
              </div>
            </div>
          </div>
        </div> */}

        {/* Certificates Wallet */}
        <div className="bg-white rounded-2xl shadow-lg border border-green-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-green-700 mb-6">Certificates Wallet</h3>
          
          {certificatesLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex justify-between items-center animate-pulse">
                  <div className="flex-1">
                    <div className="bg-gray-200 h-4 w-48 rounded mb-2"></div>
                    <div className="bg-gray-200 h-3 w-32 rounded"></div>
                  </div>
                  <div className="bg-gray-200 h-8 w-20 rounded"></div>
                </div>
              ))}
            </div>
          ) : certificates.length > 0 ? (
            <>
              <ul className="space-y-3 mb-6">
                {certificates.map((certificate) => (
                  <li key={certificate._id} className="flex justify-between items-center bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex-1">
                      <span className="font-medium text-green-900">
                        {certificate.title || `${certificate.course_title} Certificate`}
                      </span>
                      <div className="text-sm text-gray-600">
                        Course: {certificate.course_title}
                      </div>
                      {certificate.issued_date && (
                        <div className="text-xs text-gray-500">
                          Issued: {new Date(certificate.issued_date).toLocaleDateString()}
                        </div>
                      )}
                      <div className="text-xs text-green-600 font-medium">
                        {certificate.is_available ? '✅ Available' : '⏳ Course completion required'}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleViewCertificate(certificate._id)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition"
                        disabled={!certificate.is_available}
                      >
                        View
                      </button>
                      <button 
                        onClick={() => handleDownloadCertificate(certificate._id, certificate.course_title)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition"
                        disabled={!certificate.is_available}
                      >
                        Download
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              
              {/* Certificate Statistics */}
              <div className="border-t border-gray-200 pt-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-green-700">{certificates.length}</div>
                    <div className="text-sm text-green-600">Total Certificates</div>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-blue-700">
                      {certificates.filter(cert => cert.is_available).length}
                    </div>
                    <div className="text-sm text-blue-600">Available Now</div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-4">🏆</div>
              <p className="text-lg font-medium mb-2">No certificates yet</p>
              <p className="text-sm">Complete courses to earn certificates!</p>
              <div className="mt-4 text-xs text-gray-400">
                Certificates will automatically become available when you complete courses.
              </div>
            </div>
          )}
        </div>

      
      

        {/* Support Ticket System */}
        <div className="bg-white rounded-2xl shadow-lg border border-red-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-red-700 mb-6">Support Ticket System</h3>
          
          {ticketMessage && (
            <div className={`mb-4 p-4 rounded-lg ${ticketMessage.includes('✅') ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
              <div className="whitespace-pre-line">{ticketMessage}</div>
            </div>
          )}
          
          <form onSubmit={handleSupportSubmit} className="space-y-4">
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={supportForm.subject}
              onChange={handleSupportInput}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-300"
              required
            />
            <textarea
              name="message"
              placeholder="Describe your issue..."
              value={supportForm.message}
              onChange={handleSupportInput}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-300"
              rows={4}
              required
            />
            <button
              type="submit"
              disabled={isSubmittingTicket}
              className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-2 rounded transition"
            >
              {isSubmittingTicket ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </span>
              ) : (
                'Submit Ticket'
              )}
            </button>
          </form>
          
          <div className="mt-4 text-sm text-gray-600">
            <p><strong>Need help?</strong> Submit a support ticket and we'll get back to you as soon as possible!</p>
            <p className="mt-1">📧 Support Email: <span className="font-medium">mohdsoyeb002@gmail.com</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;

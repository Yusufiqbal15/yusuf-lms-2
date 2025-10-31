import { useState, useEffect } from 'react';
import { FaBookOpen, FaCertificate, FaChalkboardTeacher, FaClipboardCheck, FaSignInAlt, FaUserGraduate, FaUsers, FaUserPlus, FaVideo, FaPlay, FaCalendar } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
const instructorStats = [
  {
    id: 1,
    label: 'Courses Taught',
    value: 4,
    icon: <FaBookOpen className="text-green-600 text-2xl" />,
  },
  {
    id: 2,
    label: 'Assignments Created',
    value: 15,
    icon: <FaClipboardCheck className="text-blue-600 text-2xl" />,
  },
  {
    id: 3,
    label: 'Students Enrolled',
    value: 80,
    icon: <FaUsers className="text-purple-600 text-2xl" />,
  },
  {
    id: 4,
    label: 'Live Classes Hosted',
    value: 10,
    icon: <FaChalkboardTeacher className="text-yellow-500 text-2xl" />,
  },
  {
    id: 5,
    label: 'Certificates Issued',
    value: 9,
    icon: <FaCertificate className="text-pink-500 text-2xl" />,
  },
];

const managementSections = [
  {
    title: 'Manage Courses',
    description: 'Create, edit, or delete your courses and manage content.',
    icon: <FaBookOpen className="text-green-600 text-3xl mb-2" />,
  },
  {
    title: 'Assignments',
    description: 'Create and review assignments, and grade submissions.',
    icon: <FaClipboardCheck className="text-blue-600 text-3xl mb-2" />,
  },
  {
    title: 'Students',
    description: 'Monitor student progress and engagement in your courses.',
    icon: <FaUsers className="text-purple-600 text-3xl mb-2" />,
  },
  {
    title: 'Live Classes',
    description: 'Schedule and host live classes for your students.',
    icon: <FaChalkboardTeacher className="text-yellow-500 text-3xl mb-2" />,
  },
  {
    title: 'Certificates',
    description: 'Issue and manage certificates for course completion.',
    icon: <FaCertificate className="text-pink-500 text-3xl mb-2" />,
  },
];

const InstructorDAshboard = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('instructorToken') !== null;
  });
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null);
  const [instructorName, setInstructorName] = useState('');
  const [students, setStudents] = useState([]);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [evaluations, setEvaluations] = useState([]);
  const [evaluationsLoading, setEvaluationsLoading] = useState(false);

  // Check authentication on mount
  useEffect(() => {
    if (isLoggedIn) {
      fetchDashboardData();
      fetchStudentData();
      fetchEvaluationData();
    }
  }, [isLoggedIn]);

  // Fetch instructor dashboard data
  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('instructorToken');
      const response = await fetch('http://127.0.0.1:8000/instructor/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('Dashboard response data:', data);
        setStats(data.stats);
        
        // Extract instructor name from the dashboard response
        if (data.instructor && data.instructor.name) {
          console.log('Found instructor name in dashboard:', data.instructor.name);
          setInstructorName(data.instructor.name);
          
          // Update localStorage with the instructor name
          const existingUser = JSON.parse(localStorage.getItem('instructorUser') || '{}');
          localStorage.setItem('instructorUser', JSON.stringify({
            ...existingUser,
            name: data.instructor.name
          }));
        } else {
          console.log('No instructor name found in dashboard response, instructor data:', data.instructor);
          // Fallback to localStorage
          const instructorUser = localStorage.getItem('instructorUser');
          if (instructorUser) {
            const userData = JSON.parse(instructorUser);
            console.log('Using fallback name from localStorage:', userData.name);
            setInstructorName(userData.name || 'Instructor');
          }
        }
      } else {
        console.error('Failed to fetch dashboard data, status:', response.status);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  // Fetch student data for instructor's courses
  const fetchStudentData = async () => {
    setStudentsLoading(true);
    try {
      const token = localStorage.getItem('instructorToken');
      const response = await fetch('http://127.0.0.1:8000/instructor/students', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('Students data:', data);
        setStudents(data);
        
        // Refresh dashboard stats after fetching students
        fetchDashboardData();
      } else {
        console.error('Failed to fetch students data, status:', response.status);
        setStudents([]); // Set empty array on error
      }
    } catch (error) {
      console.error('Error fetching students data:', error);
      setStudents([]); // Set empty array on error
    } finally {
      setStudentsLoading(false);
    }
  };

  // Fetch evaluation data for instructor's assignments and quizzes
  const fetchEvaluationData = async () => {
    setEvaluationsLoading(true);
    try {
      const token = localStorage.getItem('instructorToken');
      const response = await fetch('http://127.0.0.1:8000/instructor/evaluations', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('Evaluations data:', data);
        setEvaluations(data);
      } else {
        console.error('Failed to fetch evaluations data, status:', response.status);
        setEvaluations([]); // Set empty array on error
      }
    } catch (error) {
      console.error('Error fetching evaluations data:', error);
      setEvaluations([]); // Set empty array on error
    } finally {
      setEvaluationsLoading(false);
    }
  };

  const handleInput = e => setForm({ ...form, [e.target.name]: e.target.value });
  
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return setError('All fields required');
    
    setLoading(true);
    setError('');
    
    try {
      console.log('Attempting login with:', { email: form.email, password: '***' });
      
      const response = await fetch('http://127.0.0.1:8000/instructor/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password
        })
      });
      
      const data = await response.json();
      console.log('Login response:', { status: response.status, data });
      
      if (response.ok) {
        // Store instructor token
        localStorage.setItem('instructorToken', data.access_token);
        
        // Decode token to get user info
        const tokenPayload = JSON.parse(atob(data.access_token.split('.')[1]));
        console.log('Token payload:', tokenPayload);
        
        localStorage.setItem('instructorUser', JSON.stringify({
          name: tokenPayload.name || tokenPayload.email.split('@')[0],
          email: tokenPayload.email,
          role: tokenPayload.role,
          user_id: tokenPayload.user_id
        }));
        
        console.log('Setting instructor name to:', tokenPayload.name || tokenPayload.email.split('@')[0]);
        setInstructorName(tokenPayload.name || tokenPayload.email.split('@')[0]);
        setIsLoggedIn(true);
        setError('');
        console.log('Instructor login successful:', tokenPayload);
      } else {
        console.error('Login failed:', data);
        setError(data.detail || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.confirm) {
      return setError('All fields required');
    }
    if (form.password !== form.confirm) {
      return setError('Passwords do not match');
    }
    
    setLoading(true);
    setError('');
    
    try {
      console.log('Attempting registration with:', { 
        name: form.name, 
        email: form.email, 
        password: '***',
        role: 'instructor' 
      });
      
      const response = await fetch('http://127.0.0.1:8000/instructor/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          role: 'instructor'
        })
      });
      
      const data = await response.json();
      console.log('Registration response:', { status: response.status, data });
      
      if (response.ok) {
        // Store instructor token
        localStorage.setItem('instructorToken', data.access_token);
        
        // Decode token to get user info
        const tokenPayload = JSON.parse(atob(data.access_token.split('.')[1]));
        
        localStorage.setItem('instructorUser', JSON.stringify({
          name: form.name,
          email: tokenPayload.email,
          role: tokenPayload.role,
          user_id: tokenPayload.user_id
        }));
        
        setInstructorName(form.name);
        setIsLoggedIn(true);
        setError('');
        console.log('Instructor registration successful:', tokenPayload);
        console.log('Remember these credentials for future login:');
        console.log('Email:', form.email);
        console.log('Password:', form.password);
      } else {
        console.error('Registration failed:', data);
        setError(data.detail || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('instructorToken');
    localStorage.removeItem('instructorUser');
    setForm({ name: '', email: '', password: '', confirm: '' });
    setStats(null);
    setInstructorName('');
    setStudents([]);
    setEvaluations([]);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-400">
          <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
            <FaUserGraduate className="mr-2" /> Instructor {isRegister ? 'Register' : 'Login'}
          </h2>
          <form onSubmit={isRegister ? handleRegister : handleLogin} className="space-y-4">
            {isRegister && (
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                value={form.name}
                onChange={handleInput}
                disabled={loading}
              />
            )}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
              value={form.email}
              onChange={handleInput}
              disabled={loading}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
              value={form.password}
              onChange={handleInput}
              disabled={loading}
            />
            {isRegister && (
              <input
                type="password"
                name="confirm"
                placeholder="Confirm Password"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                value={form.confirm}
                onChange={handleInput}
                disabled={loading}
              />
            )}
            {error && <div className="text-red-500 text-sm text-center">{error}</div>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition disabled:opacity-50"
            >
              {loading ? 'Please wait...' : (
                <>
                  {isRegister ? <FaUserPlus className="inline mr-1" /> : <FaSignInAlt className="inline mr-1" />} 
                  {isRegister ? 'Create Instructor Account' : 'Login'}
                </>
              )}
            </button>
          </form>
          <div className="mt-4 text-center">
            <button
              className="text-blue-600 hover:underline text-sm"
              onClick={() => { setIsRegister(!isRegister); setError(''); }}
              disabled={loading}
            >
              {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-green-800 drop-shadow-lg">
            👨‍🏫 {instructorName ? `${instructorName}'s Dashboard` : 'Instructor Dashboard'}
          </h2>
          <div className="flex gap-3">
            <button
              onClick={fetchDashboardData}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded font-semibold"
            >
              Refresh Stats
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-semibold"
            >
              Logout
            </button>
          </div>
        </div>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mb-12">
          {stats ? Object.entries({
            'Courses Taught': stats.courses_taught,
            'Assignments Created': stats.assignments_created,
            'Students Enrolled': stats.students_enrolled,
            'Live Classes Hosted': stats.live_classes_hosted,
            'Certificates Issued': stats.certificates_issued,
          }).map(([label, value], index) => (
            <div
              key={index}
              className="bg-white border border-green-100 p-7 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="mb-2">{instructorStats[index]?.icon}</div>
              <div className="text-2xl font-bold text-green-900 mb-1">{value}</div>
              <div className="text-base text-gray-600 text-center font-medium">{label}</div>
            </div>
          )) : instructorStats.map(stat => (
            <div
              key={stat.id}
              className="bg-white border border-green-100 p-7 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-green-900 mb-1">{stat.value}</div>
              <div className="text-base text-gray-600 text-center font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Course Creation & Analytics */}
      <div className="bg-white rounded-xl shadow border border-green-100 p-4 sm:p-6">
          <h3 className="text-xl font-bold text-green-700 mb-6">Course Creation & Analytics</h3>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-4">
              <Link to="/createcourse">
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded font-semibold">
                  Create New Course
                </button>
              </Link>
              <button 
                onClick={() => navigate('/live-class')}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded font-semibold flex items-center gap-2"
              >
                <FaVideo />
                Start Live Class
              </button>
              <Link to="/schedule">
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded font-semibold flex items-center gap-2">
                  <FaCalendar />
                  Schedule Class
                </button>
              </Link>
              <Link to="/create-assignment">
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded font-semibold">
                  Create Assignment
                </button>
              </Link>
              <Link to="/create">
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded font-semibold">
                  Create Quiz
                </button>
              </Link>
              <Link to="/grades">
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded font-semibold">
                  Assignment Grades
                </button>
              </Link>
               <Link to="/create-class">
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded font-semibold">
                  Create Class
                </button>
              </Link>
            </div>
            <div className="mt-4">
              <div className="font-medium text-gray-700 mb-2">Course Analytics</div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <div className="bg-blue-500 h-4 rounded-full" style={{ width: '80%' }}></div>
              </div>
              <div className="text-sm text-gray-500">Avg. Completion Rate: 80%</div>
            </div>
          </div>
        </div>

        {/* Student List & Report */}
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 mt-8 mb-10 p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-blue-700">Student List & Report</h3>
            <button
              onClick={fetchStudentData}
              disabled={studentsLoading}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-semibold disabled:opacity-50"
            >
              {studentsLoading ? 'Loading...' : 'Refresh'}
            </button>
          </div>
          
          {studentsLoading ? (
            <div className="text-center py-8">
              <div className="text-gray-500">Loading student data...</div>
            </div>
          ) : students.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-500">No students found in your courses yet.</div>
              <div className="text-sm text-gray-400 mt-2">Students will appear here once they submit assignments or take quizzes.</div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="py-3 px-4 font-semibold text-gray-700">Name</th>
                    <th className="py-3 px-4 font-semibold text-gray-700">Email</th>
                    <th className="py-3 px-4 font-semibold text-gray-700">Course</th>
                    <th className="py-3 px-4 font-semibold text-gray-700">Completion Status</th>
                    <th className="py-3 px-4 font-semibold text-gray-700">Progress Details</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, index) => (
                    <tr key={student.student_id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="py-3 px-4 font-medium">{student.name}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{student.email}</td>
                      <td className="py-3 px-4">{student.course_name}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          student.completion_status === 'Completed' 
                            ? 'bg-green-100 text-green-700'
                            : student.completion_status === 'In Progress'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {student.completion_status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <div className="flex flex-col gap-1">
                          <div className="text-gray-600">
                            Assignments: {student.completed_assignments}/{student.total_assignments}
                          </div>
                          <div className="text-gray-600">
                            Quizzes: {student.completed_quizzes}/{student.total_quizzes}
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Earning Summary */}

        
     

        {/* Quiz/Assignment Evaluation */}
        <div className="bg-white rounded-2xl shadow-lg border border-purple-100 mb-10 p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-purple-700">Quiz / Assignment Evaluation</h3>
            <button
              onClick={fetchEvaluationData}
              disabled={evaluationsLoading}
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded font-semibold disabled:opacity-50"
            >
              {evaluationsLoading ? 'Loading...' : 'Refresh'}
            </button>
          </div>
          
          {evaluationsLoading ? (
            <div className="text-center py-8">
              <div className="text-gray-500">Loading evaluation data...</div>
            </div>
          ) : evaluations.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-500">No assignments or quizzes to evaluate yet.</div>
              <div className="text-sm text-gray-400 mt-2">Create assignments and quizzes, and students' submissions will appear here for evaluation.</div>
            </div>
          ) : (
            <ul className="space-y-3">
              {evaluations.map((evaluation, index) => (
                <li key={evaluation.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-purple-900">{evaluation.title}</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        evaluation.type === 'assignment' 
                          ? 'bg-blue-100 text-blue-700' 
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {evaluation.type}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      Course: {evaluation.course_name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {evaluation.type === 'assignment' 
                        ? `${evaluation.pending_count} pending submission(s)`
                        : `${evaluation.pending_count} recent attempt(s)`
                      }
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded text-sm font-medium ${
                      evaluation.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-700'
                        : evaluation.status === 'completed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {evaluation.status === 'pending' ? 'Pending' : 'Completed'}
                    </span>
                    
                    {evaluation.status === 'pending' ? (
                      <button 
                        className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-1 rounded font-semibold"
                        onClick={() => {
                          // TODO: Navigate to evaluation page
                          console.log(`Evaluate ${evaluation.type}: ${evaluation.id}`);
                        }}
                      >
                        Evaluate
                      </button>
                    ) : (
                      <button 
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded font-semibold"
                        onClick={() => {
                          // TODO: Navigate to view results page
                          console.log(`View ${evaluation.type}: ${evaluation.id}`);
                        }}
                      >
                        View Results
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

       
      </div>
    </div>
  );
};

export default InstructorDAshboard;

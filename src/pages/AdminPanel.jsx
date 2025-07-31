
import { useEffect, useState } from 'react';
import { FaBookOpen, FaCertificate, FaChalkboardTeacher, FaClipboardCheck, FaSignInAlt, FaSignOutAlt, FaUserPlus, FaUsers, FaUserShield } from 'react-icons/fa';
import { Link } from 'react-router-dom';
// Modal component for admin actions
function ActionModal({ open, onClose, action, type, name, onConfirm }) {
  if (!open) return null;
  const actionColors = {
    Approve: 'bg-green-600',
    Reject: 'bg-red-600',
    Edit: 'bg-yellow-500',
    Remove: 'bg-red-600',
    Delete: 'bg-red-600',
    Issue: 'bg-green-600',
    Revoke: 'bg-red-600',
    View: 'bg-blue-600',
  };
  const color = actionColors[action] || 'bg-blue-600';
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border-t-4 border-green-400 animate-fadeIn">
        <h3 className="text-xl font-bold text-green-700 mb-4 text-center">{action} {type}</h3>
        <div className="text-gray-700 text-center mb-6">
          Are you sure you want to <span className="font-semibold text-green-700">{action.toLowerCase()}</span> <span className="font-semibold">{type}</span> <span className="font-semibold text-blue-700">'{name}'</span>?
        </div>
        <div className="flex justify-center gap-4">
          <button className={`px-5 py-2 rounded font-bold text-white shadow ${color} hover:opacity-90 transition`} onClick={onConfirm}>
            {action}
          </button>
          <button className="px-5 py-2 rounded font-bold text-gray-700 bg-gray-200 hover:bg-gray-300 shadow transition" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

const adminStats = [
  { id: 1, label: 'Total Students', value: 120, icon: <FaUsers className="text-blue-600 text-2xl" /> },
  { id: 2, label: 'Courses', value: 18, icon: <FaBookOpen className="text-green-600 text-2xl" /> },
  { id: 3, label: 'Assignments', value: 45, icon: <FaClipboardCheck className="text-yellow-500 text-2xl" /> },
  { id: 4, label: 'Instructors', value: 7, icon: <FaChalkboardTeacher className="text-purple-600 text-2xl" /> },
  { id: 5, label: 'Certificates Issued', value: 30, icon: <FaCertificate className="text-pink-500 text-2xl" /> },
];

const tabs = [
  { key: 'dashboard', label: 'Dashboard', icon: <FaUserShield className="inline mr-1" /> },
  { key: 'students', label: 'Manage Students', icon: <FaUsers className="inline mr-1" /> },
  { key: 'courses', label: 'Manage Courses', icon: <FaBookOpen className="inline mr-1" /> },
  { key: 'assignments', label: 'Manage Assignments', icon: <FaClipboardCheck className="inline mr-1" /> },
  { key: 'instructors', label: 'Manage Instructors', icon: <FaChalkboardTeacher className="inline mr-1" /> },
  { key: 'certificates', label: 'Certificates', icon: <FaCertificate className="inline mr-1" /> },
];

function AdminPanel() {
  // Modal state
  const [modal, setModal] = useState({ open: false, action: '', type: '', name: '' });
  // Only one admin allowed
  const [isAuth, setIsAuth] = useState(() => {
    return localStorage.getItem('adminAuth') === 'true';
  });
  const [isRegister, setIsRegister] = useState(() => {
    // If admin already exists, show login only
    return !localStorage.getItem('adminUser');
  });
  const [tab, setTab] = useState('dashboard');
  const [form, setForm] = useState({ username: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  // ...existing code...

  // Sync isAuth with localStorage on mount
  useEffect(() => {
    if (localStorage.getItem('adminAuth') === 'true') {
      setIsAuth(true);
    }
  }, []);

  // Modal openers for each action
  const openModal = (action, type, name) => setModal({ open: true, action, type, name });
  const closeModal = () => setModal({ open: false, action: '', type: '', name: '' });
  const confirmModal = () => {
    // Here you would call backend/API for real action
    closeModal();
    // Optionally show a toast or notification
  };

  // Mock login/register handlers
  const handleInput = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleLogin = e => {
    e.preventDefault();
    if (!form.username || !form.password) return setError('All fields required');
    const adminUser = JSON.parse(localStorage.getItem('adminUser'));
    if (!adminUser || form.username !== adminUser.username || form.password !== adminUser.password) {
      setError('Invalid username or password');
      return;
    }
    setIsAuth(true);
    localStorage.setItem('adminAuth', 'true');
    setError('');
  };
  const handleRegister = e => {
    e.preventDefault();
    if (!form.username || !form.password || !form.confirm) return setError('All fields required');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    // Only allow one admin registration
    if (localStorage.getItem('adminUser')) {
      setError('Admin already registered. Please login.');
      setIsRegister(false);
      return;
    }
    localStorage.setItem('adminUser', JSON.stringify({ username: form.username, password: form.password }));
    setIsAuth(true);
    localStorage.setItem('adminAuth', 'true');
    setError('');
  };
  const handleLogout = () => {
    setIsAuth(false);
    localStorage.removeItem('adminAuth');
    setForm({ username: '', password: '', confirm: '' });
    setTab('dashboard');
  };

  // Tab content mockups
  const renderTab = () => {
    switch (tab) {
      case 'dashboard':
        return (
          <div>
            <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mb-12">
              {adminStats.map(stat => (
                <div key={stat.id} className="bg-white border border-blue-100 p-7 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-2xl transition-shadow duration-300">
                  <div className="mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-blue-900 mb-1">{stat.value}</div>
                  <div className="text-base text-gray-600 text-center font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
            {/* Full Platform Control & Management Sections */}
            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-8 mb-4">
              <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-8 flex flex-col gap-3">
                <h3 className="text-lg font-bold text-green-700 mb-2">Full Platform Control</h3>
                <ul className="list-disc ml-5 text-gray-700 text-sm">
                  <li>Global settings & configuration</li>
                  <li>System status & analytics</li>
                  <li>Custom CMS pages (About, Contact, Privacy)</li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-8 flex flex-col gap-3">
                <h3 className="text-lg font-bold text-blue-700 mb-2">Manage Instructors & Students</h3>
                <ul className="list-disc ml-5 text-gray-700 text-sm">
                  <li>View, approve, or reject instructors</li>
                  <li>Manual student enrollment</li>
                  <li>Bulk import/export</li>
                  <li>Content moderation</li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-8 flex flex-col gap-3">
                <h3 className="text-lg font-bold text-purple-700 mb-2">Course & Category Control</h3>
                <ul className="list-disc ml-5 text-gray-700 text-sm">
                  <li>Create, edit, or delete courses</li>
                  <li>Manage categories & tags</li>
                  <li>Approve/reject course submissions</li>
                  <li>Assign instructors</li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl shadow-lg border border-yellow-100 p-8 flex flex-col gap-3">
                <h3 className="text-lg font-bold text-yellow-700 mb-2">Commission, Revenue & Payout</h3>
                <ul className="list-disc ml-5 text-gray-700 text-sm">
                  <li>Set instructor commission rates</li>
                  <li>View revenue analytics</li>
                  <li>Manage payouts & withdrawal requests</li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl shadow-lg border border-pink-100 p-8 flex flex-col gap-3">
                <h3 className="text-lg font-bold text-pink-700 mb-2">Content Moderation</h3>
                <ul className="list-disc ml-5 text-gray-700 text-sm">
                  <li>Review and moderate course content</li>
                  <li>Flag inappropriate material</li>
                  <li>Audit assignment/quiz submissions</li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 flex flex-col gap-3">
                <h3 className="text-lg font-bold text-gray-700 mb-2">Custom CMS & Legal Pages</h3>
                <ul className="list-disc ml-5 text-gray-700 text-sm">
                  <li>Edit About, Contact, Privacy Policy</li>
                  <li>Manage Terms & Conditions</li>
                  <li>Site branding & information</li>
                </ul>
              </div>
            </div>
            <div className="text-center text-gray-500 mt-8">Welcome to the Admin Dashboard. Use the sections above for full control and management of the LMS platform.</div>
          </div>
        );
      case 'students':
        // Data for students
        const students = [
          { name: 'Mohd Soyeb', email: 'soyeb@email.com', status: 'Active' },
          { name: 'Priya Singh', email: 'priya@email.com', status: 'Pending' },
        ];
        return (
          <div className="bg-white rounded-xl p-8 shadow">
            <h3 className="text-xl font-bold text-blue-700 mb-6">Manage Students</h3>
            <div className="mb-4 flex gap-4">
              <input type="text" placeholder="Search students..." className="border px-3 py-2 rounded w-1/2" />
              <button className="bg-green-500 text-white px-4 py-2 rounded font-semibold">Manual Enrollment</button>
            </div>
            {/* Table for medium/large screens */}
            <div className="hidden sm:block">
              <table className="w-full text-left border-collapse mb-6">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="py-2 px-4">Name</th>
                    <th className="py-2 px-4">Email</th>
                    <th className="py-2 px-4">Status</th>
                    <th className="py-2 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(s => (
                    <tr key={s.name}>
                      <td className="py-2 px-4">{s.name}</td>
                      <td className="py-2 px-4">{s.email}</td>
                      <td className="py-2 px-4">{s.status}</td>
                      <td className="py-2 px-4 flex gap-2">
                        {s.status === 'Active' ? (
                          <>
                            <button className="bg-yellow-400 text-white px-3 py-1 rounded" onClick={() => openModal('Edit', 'Student', s.name)}>Edit</button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Remove', 'Student', s.name)}>Remove</button>
                          </>
                        ) : (
                          <>
                            <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => openModal('Approve', 'Student', s.name)}>Approve</button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Reject', 'Student', s.name)}>Reject</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Cards for small screens */}
            <div className="sm:hidden grid grid-cols-1 gap-4">
              {students.map(s => (
                <div key={s.name} className="border rounded-xl shadow p-4 flex flex-col gap-2 bg-blue-50">
                  <div className="font-bold text-lg text-blue-700">{s.name}</div>
                  <div className="text-sm text-gray-700">Email: {s.email}</div>
                  <div className="text-sm text-gray-700">Status: <span className={`font-semibold ${s.status === 'Active' ? 'text-green-600' : 'text-yellow-600'}`}>{s.status}</span></div>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {s.status === 'Active' ? (
                      <>
                        <button className="bg-yellow-400 text-white px-3 py-1 rounded" onClick={() => openModal('Edit', 'Student', s.name)}>Edit</button>
                        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Remove', 'Student', s.name)}>Remove</button>
                      </>
                    ) : (
                      <>
                        <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => openModal('Approve', 'Student', s.name)}>Approve</button>
                        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Reject', 'Student', s.name)}>Reject</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'courses':
        const courses = [
          { course: 'Spoken English Mastery', category: 'English', instructor: 'Soyeb', status: 'Pending' },
          { course: 'IELTS Preparation', category: 'Exam Prep', instructor: 'Active', status: 'Active' },
        ];
        return (
          <div className="bg-white rounded-xl p-8 shadow">
            <h3 className="text-xl font-bold text-purple-700 mb-6">Manage Courses & Categories</h3>
            <div className="mb-4 flex gap-4">
              <button className="bg-green-500 text-white px-4 py-2 rounded font-semibold">Add Course</button>
              <button className="bg-blue-500 text-white px-4 py-2 rounded font-semibold">Add Category</button>
            </div>
            <div className="hidden sm:block">
              <table className="w-full text-left border-collapse mb-6">
                <thead>
                  <tr className="bg-purple-50">
                    <th className="py-2 px-4">Course</th>
                    <th className="py-2 px-4">Category</th>
                    <th className="py-2 px-4">Instructor</th>
                    <th className="py-2 px-4">Status</th>
                    <th className="py-2 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map(c => (
                    <tr key={c.course}>
                      <td className="py-2 px-4">{c.course}</td>
                      <td className="py-2 px-4">{c.category}</td>
                      <td className="py-2 px-4">{c.instructor}</td>
                      <td className="py-2 px-4">{c.status}</td>
                      <td className="py-2 px-4 flex gap-2">
                        {c.status === 'Active' ? (
                          <>
                            <button className="bg-yellow-400 text-white px-3 py-1 rounded" onClick={() => openModal('Edit', 'Course', c.course)}>Edit</button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Delete', 'Course', c.course)}>Delete</button>
                          </>
                        ) : (
                          <>
                            <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => openModal('Approve', 'Course', c.course)}>Approve</button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Reject', 'Course', c.course)}>Reject</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="sm:hidden grid grid-cols-1 gap-4">
              {courses.map(c => (
                <div key={c.course} className="border rounded-xl shadow p-4 flex flex-col gap-2 bg-purple-50">
                  <div className="font-bold text-lg text-purple-700">{c.course}</div>
                  <div className="text-sm text-gray-700">Category: {c.category}</div>
                  <div className="text-sm text-gray-700">Instructor: {c.instructor}</div>
                  <div className="text-sm text-gray-700">Status: <span className={`font-semibold ${c.status === 'Active' ? 'text-green-600' : 'text-yellow-600'}`}>{c.status}</span></div>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {c.status === 'Active' ? (
                      <>
                        <button className="bg-yellow-400 text-white px-3 py-1 rounded" onClick={() => openModal('Edit', 'Course', c.course)}>Edit</button>
                        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Delete', 'Course', c.course)}>Delete</button>
                      </>
                    ) : (
                      <>
                        <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => openModal('Approve', 'Course', c.course)}>Approve</button>
                        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Reject', 'Course', c.course)}>Reject</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'assignments':
        const assignments = [
          { title: 'React Project', course: 'Spoken English Mastery', status: 'Pending' },
          { title: 'Python Analysis', course: 'IELTS Preparation', status: 'Active' },
        ];
        return (
          <div className="bg-white rounded-xl p-8 shadow">
            <h3 className="text-xl font-bold text-pink-700 mb-6">Manage Assignments</h3>
            {/* Add Assignment button for medium/large screens */}
            <div className="mb-4 flex gap-4 hidden sm:flex">
              <Link to="/create-assignment">
              <button className="bg-green-500 text-white px-4 py-2 rounded font-semibold">Add Assignment</button>
            </Link></div>
            {/* Add Assignment button centered for small screens */}
            <div className="mb-4 sm:hidden flex justify-center">
              <Link to="/create-assignment">
                <button className="bg-green-500 text-white px-4 py-2 rounded font-semibold">Add Assignment</button>
              </Link>
            </div>
            <div className="hidden sm:block">
              <table className="w-full text-left border-collapse mb-6">
                <thead>
                  <tr className="bg-pink-50">
                    <th className="py-2 px-4">Title</th>
                    <th className="py-2 px-4">Course</th>
                    <th className="py-2 px-4">Status</th>
                    <th className="py-2 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {assignments.map(a => (
                    <tr key={a.title}>
                      <td className="py-2 px-4">{a.title}</td>
                      <td className="py-2 px-4">{a.course}</td>
                      <td className="py-2 px-4">{a.status}</td>
                      <td className="py-2 px-4 flex gap-2">
                        {a.status === 'Active' ? (
                          <>
                            <button className="bg-yellow-400 text-white px-3 py-1 rounded" onClick={() => openModal('Edit', 'Assignment', a.title)}>Edit</button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Delete', 'Assignment', a.title)}>Delete</button>
                          </>
                        ) : (
                          <>
                            <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => openModal('Approve', 'Assignment', a.title)}>Approve</button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Reject', 'Assignment', a.title)}>Reject</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="sm:hidden grid grid-cols-1 gap-4">
              {assignments.map(a => (
                <div key={a.title} className="border rounded-xl shadow p-4 flex flex-col gap-2 bg-pink-50">
                  <div className="font-bold text-lg text-pink-700">{a.title}</div>
                  <div className="text-sm text-gray-700">Course: {a.course}</div>
                  <div className="text-sm text-gray-700">Status: <span className={`font-semibold ${a.status === 'Active' ? 'text-green-600' : 'text-yellow-600'}`}>{a.status}</span></div>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {a.status === 'Active' ? (
                      <>
                        <button className="bg-yellow-400 text-white px-3 py-1 rounded" onClick={() => openModal('Edit', 'Assignment', a.title)}>Edit</button>
                        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Delete', 'Assignment', a.title)}>Delete</button>
                      </>
                    ) : (
                      <>
                        <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => openModal('Approve', 'Assignment', a.title)}>Approve</button>
                        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Reject', 'Assignment', a.title)}>Reject</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'instructors':
        const instructors = [
          { name: 'Soyeb', email: 'soyeb@email.com', status: 'Pending' },
          { name: 'Ajay', email: 'ajay@email.com', status: 'Active' },
        ];
        return (
          <div className="bg-white rounded-xl p-8 shadow">
            <h3 className="text-xl font-bold text-green-700 mb-6">Manage Instructors</h3>
            <div className="mb-4 flex gap-4">
              <button className="bg-green-500 text-white px-4 py-2 rounded font-semibold">Add Instructor</button>
            </div>
            <div className="hidden sm:block">
              <table className="w-full text-left border-collapse mb-6">
                <thead>
                  <tr className="bg-green-50">
                    <th className="py-2 px-4">Name</th>
                    <th className="py-2 px-4">Email</th>
                    <th className="py-2 px-4">Status</th>
                    <th className="py-2 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {instructors.map(i => (
                    <tr key={i.name}>
                      <td className="py-2 px-4">{i.name}</td>
                      <td className="py-2 px-4">{i.email}</td>
                      <td className="py-2 px-4">{i.status}</td>
                      <td className="py-2 px-4 flex gap-2">
                        {i.status === 'Active' ? (
                          <>
                            <button className="bg-yellow-400 text-white px-3 py-1 rounded" onClick={() => openModal('Edit', 'Instructor', i.name)}>Edit</button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Remove', 'Instructor', i.name)}>Remove</button>
                          </>
                        ) : (
                          <>
                            <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => openModal('Approve', 'Instructor', i.name)}>Approve</button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Reject', 'Instructor', i.name)}>Reject</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="sm:hidden grid grid-cols-1 gap-4">
              {instructors.map(i => (
                <div key={i.name} className="border rounded-xl shadow p-4 flex flex-col gap-2 bg-green-50">
                  <div className="font-bold text-lg text-green-700">{i.name}</div>
                  <div className="text-sm text-gray-700">Email: {i.email}</div>
                  <div className="text-sm text-gray-700">Status: <span className={`font-semibold ${i.status === 'Active' ? 'text-green-600' : 'text-yellow-600'}`}>{i.status}</span></div>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {i.status === 'Active' ? (
                      <>
                        <button className="bg-yellow-400 text-white px-3 py-1 rounded" onClick={() => openModal('Edit', 'Instructor', i.name)}>Edit</button>
                        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Remove', 'Instructor', i.name)}>Remove</button>
                      </>
                    ) : (
                      <>
                        <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => openModal('Approve', 'Instructor', i.name)}>Approve</button>
                        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Reject', 'Instructor', i.name)}>Reject</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'certificates':
        const certificates = [
          { title: 'Spoken English Mastery Certificate', student: 'Mohd Soyeb', status: 'Issued' },
          { title: 'IELTS Preparation Certificate', student: 'Amit', status: 'Pending' },
        ];
        return (
          <div className="bg-white rounded-xl p-8 shadow">
            <h3 className="text-xl font-bold text-yellow-700 mb-6">Manage Certificates</h3>
            <div className="mb-4 flex gap-4">
              <button className="bg-green-500 text-white px-4 py-2 rounded font-semibold">Add Certificate</button>
            </div>
            <div className="hidden sm:block">
              <table className="w-full text-left border-collapse mb-6">
                <thead>
                  <tr className="bg-yellow-50">
                    <th className="py-2 px-4">Title</th>
                    <th className="py-2 px-4">Student</th>
                    <th className="py-2 px-4">Status</th>
                    <th className="py-2 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {certificates.map(c => (
                    <tr key={c.title}>
                      <td className="py-2 px-4">{c.title}</td>
                      <td className="py-2 px-4">{c.student}</td>
                      <td className="py-2 px-4">{c.status}</td>
                      <td className="py-2 px-4 flex gap-2">
                        {c.status === 'Issued' ? (
                          <>
                            <button className="bg-yellow-400 text-white px-3 py-1 rounded" onClick={() => openModal('View', 'Certificate', c.title)}>View</button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Revoke', 'Certificate', c.title)}>Revoke</button>
                          </>
                        ) : (
                          <>
                            <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => openModal('Issue', 'Certificate', c.title)}>Issue</button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Reject', 'Certificate', c.title)}>Reject</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="sm:hidden grid grid-cols-1 gap-4">
              {certificates.map(c => (
                <div key={c.title} className="border rounded-xl shadow p-4 flex flex-col gap-2 bg-yellow-50">
                  <div className="font-bold text-lg text-yellow-700">{c.title}</div>
                  <div className="text-sm text-gray-700">Student: {c.student}</div>
                  <div className="text-sm text-gray-700">Status: <span className={`font-semibold ${c.status === 'Issued' ? 'text-green-600' : 'text-yellow-600'}`}>{c.status}</span></div>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {c.status === 'Issued' ? (
                      <>
                        <button className="bg-yellow-400 text-white px-3 py-1 rounded" onClick={() => openModal('View', 'Certificate', c.title)}>View</button>
                        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Revoke', 'Certificate', c.title)}>Revoke</button>
                      </>
                    ) : (
                      <>
                        <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => openModal('Issue', 'Certificate', c.title)}>Issue</button>
                        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => openModal('Reject', 'Certificate', c.title)}>Reject</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Auth UI
  if (!isAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-100">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-400">
          <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
            <FaUserShield className="mr-2" /> Admin {isRegister ? 'Register' : 'Login'}
          </h2>
          <form onSubmit={isRegister ? handleRegister : handleLogin} className="space-y-4">
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
              value={form.username}
              onChange={handleInput}
              disabled={!isRegister && !localStorage.getItem('adminUser')}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
              value={form.password}
              onChange={handleInput}
            />
            {isRegister && (
              <input
                type="password"
                name="confirm"
                placeholder="Confirm Password"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                value={form.confirm}
                onChange={handleInput}
              />
            )}
            {error && <div className="text-red-500 text-sm text-center">{error}</div>}
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition"
            >
              {isRegister ? <FaUserPlus className="inline mr-1" /> : <FaSignInAlt className="inline mr-1" />} {isRegister ? 'Register' : 'Login'}
            </button>
          </form>
          <div className="mt-4 text-center">
            {(!localStorage.getItem('adminUser')) && (
              <button
                className="text-blue-600 hover:underline text-sm"
                onClick={() => { setIsRegister(r => !r); setError(''); }}
              >
                {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Main admin panel UI
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-800 drop-shadow-lg flex items-center">
            <FaUserShield className="mr-2" /> Admin Panel
          </h2>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold px-4 py-2 rounded shadow transition"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center px-4 py-2 rounded-full font-semibold transition border ${tab === t.key ? 'bg-green-600 text-white border-green-600 shadow' : 'bg-white text-green-800 border-green-200 hover:bg-green-50'}`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
        {renderTab()}
        <ActionModal
          open={modal.open}
          onClose={closeModal}
          action={modal.action}
          type={modal.type}
          name={modal.name}
          onConfirm={confirmModal}
        />
      </div>
    </div>
  );
}

export default AdminPanel;

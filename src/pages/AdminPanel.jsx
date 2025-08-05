import { useEffect, useState } from 'react';
import { FaBookOpen, FaCertificate, FaChalkboardTeacher, FaClipboardCheck, FaSignInAlt, FaSignOutAlt, FaUserPlus, FaUsers, FaUserShield } from 'react-icons/fa';
import { Link } from 'react-router-dom';
// Modal component for admin actions
function ActionModal({ open, onClose, action, type, name, onConfirm, userData, onEditSubmit }) {
  const [editForm, setEditForm] = useState({ name: '', email: '', role: '', title: '', category: '', price: '', status: '' });
  const [loading, setLoading] = useState(false);

  // Initialize edit form when modal opens for edit action
  useEffect(() => {
    if (open && action === 'Edit' && userData) {
      if (type === 'Course') {
        setEditForm({
          title: userData.title || '',
          category: userData.category || '',
          price: userData.price || '',
          status: userData.published ? 'Active' : 'Pending'
        });
      } else {
        setEditForm({
          name: userData.name || '',
          email: userData.email || '',
          role: userData.role || ''
        });
      }
    }
  }, [open, action, userData, type]);

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (onEditSubmit) {
      setLoading(true);
      await onEditSubmit(editForm);
      setLoading(false);
    }
  };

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

  // Edit form modal
  if (action === 'Edit') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 w-full max-w-sm sm:max-w-md border-t-4 border-yellow-400 animate-fadeIn max-h-[90vh] overflow-y-auto">
          <h3 className="text-lg sm:text-xl font-bold text-yellow-700 mb-4 text-center">Edit {type}</h3>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            {type === 'Course' ? (
              <>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={editForm.price}
                    onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    placeholder="Enter price (e.g., 799.99)"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={editForm.status}
                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    disabled={loading}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Active">Active</option>
                  </select>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select
                    value={editForm.role}
                    onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    disabled={loading}
                  >
                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </>
            )}
            <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 mt-4 sm:mt-6">
              <button
                type="submit"
                className="flex-1 sm:flex-none px-3 sm:px-5 py-2 text-sm sm:text-base rounded font-bold text-white shadow bg-yellow-500 hover:bg-yellow-600 transition disabled:opacity-50"
                disabled={loading}
              >
                {loading ? 'Updating...' : 'Update'}
              </button>
              <button
                type="button"
                className="flex-1 sm:flex-none px-3 sm:px-5 py-2 text-sm sm:text-base rounded font-bold text-gray-700 bg-gray-200 hover:bg-gray-300 shadow transition"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Confirmation modal for other actions
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 w-full max-w-xs sm:max-w-sm lg:max-w-md border-t-4 border-green-400 animate-fadeIn">
        <h3 className="text-lg sm:text-xl font-bold text-green-700 mb-3 sm:mb-4 text-center">{action} {type}</h3>
        <div className="text-sm sm:text-base text-gray-700 text-center mb-4 sm:mb-6">
          Are you sure you want to <span className="font-semibold text-green-700">{action.toLowerCase()}</span> <span className="font-semibold">{type}</span> <span className="font-semibold text-blue-700">'{name}'</span>?
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4">
          <button
            className={`flex-1 sm:flex-none px-3 sm:px-5 py-2 text-sm sm:text-base rounded font-bold text-white shadow ${color} hover:opacity-90 transition disabled:opacity-50`}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Processing...' : action}
          </button>
          <button
            className="flex-1 sm:flex-none px-3 sm:px-5 py-2 text-sm sm:text-base rounded font-bold text-gray-700 bg-gray-200 hover:bg-gray-300 shadow transition"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// Certificate Upload Modal Component
function CertificateUploadModal({ open, onClose, onUpload }) {
  const [certificateForm, setCertificateForm] = useState({
    title: '',
    studentEmail: '',
    description: '',
    pdfFile: null
  });
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCertificateForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setCertificateForm(prev => ({
        ...prev,
        pdfFile: file
      }));
    } else {
      alert('Please select a valid PDF file');
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
   
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf') {
        setCertificateForm(prev => ({
          ...prev,
          pdfFile: file
        }));
      } else {
        alert('Please select a valid PDF file');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!certificateForm.title || !certificateForm.studentEmail || !certificateForm.pdfFile) {
      alert('Please fill all required fields and select a PDF file');
      return;
    }

    setLoading(true);
    try {
      await onUpload(certificateForm);
      setCertificateForm({
        title: '',
        studentEmail: '',
        description: '',
        pdfFile: null
      });
    } catch (error) {
      console.error('Error uploading certificate:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setCertificateForm({
      title: '',
      studentEmail: '',
      description: '',
      pdfFile: null
    });
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 w-full max-w-sm sm:max-w-md lg:max-w-lg border-t-4 border-yellow-400 animate-fadeIn max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg sm:text-xl font-bold text-yellow-700 mb-4 sm:mb-6 text-center">Upload Certificate</h3>
       
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Certificate Title */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Certificate Title *</label>
            <input
              type="text"
              name="title"
              placeholder="e.g., React Development Certificate"
              className="w-full px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-yellow-300"
              value={certificateForm.title}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Student Email */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Student Email *</label>
            <input
              type="email"
              name="studentEmail"
              placeholder="student@example.com"
              className="w-full px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-yellow-300"
              value={certificateForm.studentEmail}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              name="description"
              placeholder="Certificate description (optional)"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-300 h-20 resize-none"
              value={certificateForm.description}
              onChange={handleInputChange}
            />
          </div>

          {/* PDF File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Certificate PDF *</label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                dragActive
                  ? 'border-yellow-400 bg-yellow-50'
                  : 'border-gray-300 hover:border-yellow-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="hidden"
                id="pdfUpload"
              />
             
              {certificateForm.pdfFile ? (
                <div className="text-center">
                  <div className="text-green-600 font-medium mb-2">✓ File Selected</div>
                  <div className="text-sm text-gray-600 mb-2">{certificateForm.pdfFile.name}</div>
                  <div className="text-xs text-gray-500">
                    Size: {(certificateForm.pdfFile.size / 1024 / 1024).toFixed(2)} MB
                  </div>
                  <button
                    type="button"
                    onClick={() => setCertificateForm(prev => ({ ...prev, pdfFile: null }))}
                    className="text-red-500 text-sm mt-2 hover:underline"
                  >
                    Remove file
                  </button>
                </div>
              ) : (
                <div>
                  <div className="text-gray-500 mb-2">
                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    Drag and drop your PDF file here, or{' '}
                    <label htmlFor="pdfUpload" className="text-yellow-600 hover:text-yellow-700 cursor-pointer underline">
                      browse to upload
                    </label>
                  </div>
                  <div className="text-xs text-gray-500">PDF files only, max 10MB</div>
                </div>
              )}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              type="submit"
              className="px-6 py-2 rounded font-bold text-white shadow bg-yellow-500 hover:bg-yellow-600 transition disabled:opacity-50 flex items-center gap-2"
              disabled={loading || !certificateForm.pdfFile}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Uploading...
                </>
              ) : (
                'Upload Certificate'
              )}
            </button>
            <button
              type="button"
              className="px-6 py-2 rounded font-bold text-gray-700 bg-gray-200 hover:bg-gray-300 shadow transition"
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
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

// Dynamic stats labels for mapping backend data
const getStatsData = (stats) => {
  if (!stats) return adminStats; // Return default if no backend data
 
  return [
    { id: 1, label: 'Total Students', value: stats.total_students || 0, icon: <FaUsers className="text-blue-600 text-2xl" /> },
    { id: 2, label: 'Courses', value: stats.total_courses || 0, icon: <FaBookOpen className="text-green-600 text-2xl" /> },
    { id: 3, label: 'Assignments', value: stats.total_assignments || 0, icon: <FaClipboardCheck className="text-yellow-500 text-2xl" /> },
    { id: 4, label: 'Instructors', value: stats.total_instructors || 0, icon: <FaChalkboardTeacher className="text-purple-600 text-2xl" /> },
    { id: 5, label: 'Certificates Issued', value: stats.certificates_issued || 0, icon: <FaCertificate className="text-pink-500 text-2xl" /> },
  ];
};

const tabs = [
  { key: 'dashboard', label: 'Dashboard', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5v14l11-7z" /></svg> },
  { key: 'students', label: 'Manage Students', icon: <FaUsers className="w-5 h-5" /> },
  { key: 'courses', label: 'Manage Courses', icon: <FaBookOpen className="w-5 h-5" /> },
  { key: 'instructors', label: 'Manage Instructors', icon: <FaChalkboardTeacher className="w-5 h-5" /> },
  { key: 'certificates', label: 'Certificates', icon: <FaCertificate className="w-5 h-5" /> },
];

function AdminPanel() {
  // Modal state - enhanced to store user data for editing
  const [modal, setModal] = useState({
    open: false,
    action: '',
    type: '',
    name: '',
    userData: null
  });
  // Authentication state
  const [isAuth, setIsAuth] = useState(() => {
    return localStorage.getItem('adminToken') !== null;
  });
  const [isRegister, setIsRegister] = useState(false);
  const [adminExists, setAdminExists] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState(() => {
    return localStorage.getItem('adminCurrentTab') || 'dashboard';
  });
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null); // Will store real backend stats
 
  // Data states for different tabs
  const [students, setStudents] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  // Pagination states
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [studentsPerPage] = useState(10);
  const [totalStudents, setTotalStudents] = useState(0);

  // Certificate upload modal state
  const [certificateUploadModal, setCertificateUploadModal] = useState(false);

  // Check if admin exists on component mount
  useEffect(() => {
    checkAdminExists();
    // Also validate stored token if it exists
    if (localStorage.getItem('adminToken')) {
      validateStoredToken();
    }
  }, []);

  // Validate stored token
  const validateStoredToken = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        setIsAuth(false);
        return;
      }

      console.log('Validating stored token...');
     
      // Try to decode and check token expiration
      try {
        const tokenPayload = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Date.now() / 1000;
       
        console.log('Token payload:', tokenPayload);
        console.log('Token expires at:', new Date(tokenPayload.exp * 1000));
        console.log('Current time:', new Date());
       
        if (tokenPayload.exp < currentTime) {
          console.error('Token has expired');
          handleLogout();
          return;
        }
      } catch (decodeError) {
        console.error('Error decoding token:', decodeError);
        handleLogout();
        return;
      }

      // Validate token with backend
      const response = await fetch('http://127.0.0.1:8000/admin/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
     
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Token validation failed:', response.status, errorData);
        if (response.status === 401 || errorData.detail === 'Invalid token') {
          console.error('Stored token is invalid, logging out...');
          handleLogout();
        }
      } else {
        console.log('Token validation successful');
      }
    } catch (error) {
      console.error('Error validating token:', error);
      handleLogout();
    }
  };

  // Function to handle tab changes with localStorage persistence
  const handleTabChange = (newTab) => {
    setTab(newTab);
    localStorage.setItem('adminCurrentTab', newTab);
  };

  // Fetch dashboard data when authenticated
  useEffect(() => {
    if (isAuth) {
      fetchDashboardData();
    }
  }, [isAuth]);

  // Fetch tab-specific data when tab changes
  useEffect(() => {
    if (isAuth) {
      switch (tab) {
        case 'students':
          fetchStudents();
          break;
        case 'instructors':
          fetchInstructors();
          break;
        case 'courses':
          fetchCourses();
          break;
        default:
          break;
      }
    }
  }, [tab, isAuth]);

  // Fetch students data from backend
  const fetchStudents = async () => {
    setLoadingData(true);
    try {
      const token = localStorage.getItem('adminToken');
      console.log('Using token for students fetch:', token ? 'Token exists' : 'No token found');
     
      if (!token) {
        console.error('No admin token found');
        setIsAuth(false);
        return;
      }

      const response = await fetch('http://127.0.0.1:8000/admin/users/student', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
     
      if (response.ok) {
        const data = await response.json();
        setStudents(data.users);
        setTotalStudents(data.users.length);
        console.log('Students data:', data.users);
      } else {
        const errorData = await response.json();
        console.error('Failed to fetch students data:', response.status, errorData);
        if (response.status === 401 || errorData.detail === 'Invalid token') {
          console.error('Token is invalid, logging out...');
          handleLogout();
        }
      }
    } catch (error) {
      console.error('Error fetching students data:', error);
    } finally {
      setLoadingData(false);
    }
  };

  // Pagination functions
  const getPaginatedStudents = () => {
    const startIndex = (currentPage - 1) * studentsPerPage;
    const endIndex = startIndex + studentsPerPage;
    return students.slice(startIndex, endIndex);
  };

  const totalPages = Math.ceil(totalStudents / studentsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Reset to first page when students data changes
  useEffect(() => {
    setCurrentPage(1);
  }, [students.length]);

  // Fetch instructors data from backend
  const fetchInstructors = async () => {
    setLoadingData(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://127.0.0.1:8000/admin/users/instructor', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
     
      if (response.ok) {
        const data = await response.json();
        setInstructors(data.users);
        console.log('Instructors data:', data.users);
      } else {
        console.error('Failed to fetch instructors data');
      }
    } catch (error) {
      console.error('Error fetching instructors data:', error);
    } finally {
      setLoadingData(false);
    }
  };

  // Fetch courses data from backend
  const fetchCourses = async () => {
    setLoadingData(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://127.0.0.1:8000/courses/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
     
      if (response.ok) {
        const data = await response.json();
        setCourses(data);
        console.log('Courses data:', data);
      } else {
        console.error('Failed to fetch courses data');
      }
    } catch (error) {
      console.error('Error fetching courses data:', error);
    } finally {
      setLoadingData(false);
    }
  };

  // Fetch admin dashboard data from backend
  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      console.log('Using token for dashboard fetch:', token ? 'Token exists' : 'No token found');
     
      if (!token) {
        console.error('No admin token found');
        setIsAuth(false);
        return;
      }

      const response = await fetch('http://127.0.0.1:8000/admin/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
     
      if (response.ok) {
        const data = await response.json();
        setStats(data.stats);
        console.log('Admin dashboard stats:', data.stats);
      } else {
        const errorData = await response.json();
        console.error('Failed to fetch dashboard data:', response.status, errorData);
        if (response.status === 401 || errorData.detail === 'Invalid token') {
          console.error('Token is invalid, logging out...');
          handleLogout();
        }
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  // Check if any admin exists in the system
  const checkAdminExists = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/admin/exists');
      const data = await response.json();
      setAdminExists(data.admin_exists);
      setIsRegister(!data.admin_exists); // Show register form if no admin exists
    } catch (error) {
      console.error('Error checking admin existence:', error);
      setError('Failed to connect to server');
    }
  };

  // Modal openers for each action - enhanced to pass user data
  const openModal = (action, type, name, userData = null) => {
    setModal({
      open: true,
      action,
      type,
      name,
      userData
    });
  };
 
  const closeModal = () => {
    setModal({
      open: false,
      action: '',
      type: '',
      name: '',
      userData: null
    });
  };
 
  // Handle user update via API
  const handleUserUpdate = async (editForm) => {
    try {
      // Handle course updates differently
      if (modal.type === 'Course') {
        return await handleCourseUpdate(editForm);
      }

      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://127.0.0.1:8000/admin/users/${modal.userData._id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: editForm.name,
          role: editForm.role
        })
      });
     
      if (response.ok) {
        const result = await response.json();
        console.log('User updated successfully:', result);
       
        // Refresh the appropriate data based on current tab
        if (tab === 'students') {
          fetchStudents();
        } else if (tab === 'instructors') {
          fetchInstructors();
        }
       
        closeModal();
        alert(`${modal.type} updated successfully!`);
      } else {
        const error = await response.json();
        console.error('Failed to update user:', error);
        alert(`Failed to update ${modal.type.toLowerCase()}: ${error.detail || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error updating user:', error);
      alert(`Error updating ${modal.type.toLowerCase()}: ${error.message}`);
    }
  };
 
  // Handle user removal via API
  const handleUserRemove = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://127.0.0.1:8000/admin/users/${modal.userData._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      });
     
      if (response.ok) {
        const result = await response.json();
        console.log('User removed successfully:', result);
       
        // Refresh the appropriate data based on current tab
        if (tab === 'students') {
          fetchStudents();
        } else if (tab === 'instructors') {
          fetchInstructors();
        }
       
        closeModal();
        alert(`${modal.type} removed successfully!`);
      } else {
        const error = await response.json();
        console.error('Failed to remove user:', error);
        alert(`Failed to remove ${modal.type.toLowerCase()}: ${error.detail || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error removing user:', error);
      alert(`Error removing ${modal.type.toLowerCase()}: ${error.message}`);
    }
  };

  // Handle course update via API
  const handleCourseUpdate = async (editForm) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://127.0.0.1:8000/courses/${modal.userData.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: editForm.title,
          category: editForm.category,
          price: parseFloat(editForm.price) || 0,
          published: editForm.status === 'Active'
        })
      });
     
      if (response.ok) {
        const result = await response.json();
        console.log('Course updated successfully:', result);
       
        fetchCourses();
        closeModal();
        alert(`${modal.type} updated successfully!`);
      } else {
        const error = await response.json();
        console.error('Failed to update course:', error);
        alert(`Failed to update ${modal.type.toLowerCase()}: ${error.detail || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error updating course:', error);
      alert(`Error updating ${modal.type.toLowerCase()}: ${error.message}`);
    }
  };

  // Handle course removal via API
  const handleCourseRemove = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://127.0.0.1:8000/courses/${modal.userData.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      });
     
      if (response.ok) {
        const result = await response.json();
        console.log('Course removed successfully:', result);
       
        fetchCourses();
        closeModal();
        alert(`${modal.type} removed successfully!`);
      } else {
        const error = await response.json();
        console.error('Failed to remove course:', error);
        alert(`Failed to remove ${modal.type.toLowerCase()}: ${error.detail || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error removing course:', error);
      alert(`Error removing ${modal.type.toLowerCase()}: ${error.message}`);
    }
  };
 
  const confirmModal = () => {
    // Handle different actions
    if (modal.action === 'Remove' && modal.userData) {
      handleUserRemove();
    } else if (modal.action === 'Delete' && modal.userData && modal.type === 'Course') {
      handleCourseRemove();
    } else {
      // For other actions, just close modal (can be extended later)
      closeModal();
      // Optionally show a toast or notification
    }
  };

  // Handle certificate upload
  const handleCertificateUpload = async (certificateData) => {
    try {
      const token = localStorage.getItem('adminToken');
      console.log('Using token for certificate upload:', token ? 'Token exists' : 'No token found');
     
      if (!token) {
        alert('No authentication token found. Please login again.');
        handleLogout();
        return;
      }

      const formData = new FormData();
     
      // Append form data
      formData.append('title', certificateData.title);
      formData.append('student_email', certificateData.studentEmail);
      formData.append('description', certificateData.description);
      formData.append('certificate_file', certificateData.pdfFile);

      console.log('Uploading certificate to backend...');

      const response = await fetch('http://127.0.0.1:8000/admin/certificates/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Certificate uploaded successfully:', result);
        setCertificateUploadModal(false);
        alert('Certificate uploaded successfully!');
       
        // Refresh certificates list if we're on the certificates tab
        if (tab === 'certificates') {
          // You can add fetchCertificates() here when you implement it
        }
      } else {
        const error = await response.json();
        console.error('Failed to upload certificate:', response.status, error);
       
        if (response.status === 401 || error.detail === 'Invalid token') {
          alert('Authentication expired. Please login again.');
          handleLogout();
        } else {
          alert(`Failed to upload certificate: ${error.detail || 'Unknown error'}`);
        }
      }
    } catch (error) {
      console.error('Error uploading certificate:', error);
      alert(`Error uploading certificate: ${error.message}`);
    }
  };

  // Backend authentication handlers
  const handleInput = e => setForm({ ...form, [e.target.name]: e.target.value });
 
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return setError('All fields required');
   
    setLoading(true);
    setError('');
   
    try {
      const response = await fetch('http://127.0.0.1:8000/admin/login', {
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
     
      if (response.ok) {
        // Store admin token
        localStorage.setItem('adminToken', data.access_token);
       
        // Decode token to get user info (simple decode, not verification)
        const tokenPayload = JSON.parse(atob(data.access_token.split('.')[1]));
       
        localStorage.setItem('adminUser', JSON.stringify({
          email: tokenPayload.email,
          role: tokenPayload.role,
          user_id: tokenPayload.user_id
        }));
       
        setIsAuth(true);
        setError('');
        console.log('Admin login successful:', tokenPayload);
       
        // Fetch dashboard data after successful login
        setTimeout(() => fetchDashboardData(), 100);
      } else {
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
      const response = await fetch('http://127.0.0.1:8000/admin/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          role: 'admin'
        })
      });
     
      const data = await response.json();
     
      if (response.ok) {
        // Registration successful - check if we got tokens or just success message
        if (data.access_token) {
          // Got tokens, store them
          localStorage.setItem('adminToken', data.access_token);
         
          // Decode token to get user info
          const tokenPayload = JSON.parse(atob(data.access_token.split('.')[1]));
         
          localStorage.setItem('adminUser', JSON.stringify({
            name: form.name,
            email: tokenPayload.email,
            role: tokenPayload.role,
            user_id: tokenPayload.user_id
          }));
         
          setIsAuth(true);
          setAdminExists(true);
          setError('');
          console.log('Admin registration successful:', tokenPayload);
         
          // Fetch dashboard data after successful registration
          setTimeout(() => fetchDashboardData(), 100);
        } else {
          // Registration successful but no tokens, show success message
          setError('');
          setAdminExists(true);
          setIsRegister(false);
          setForm({ name: '', email: '', password: '', confirm: '' });
          alert('Admin registration successful! Please login with your credentials.');
        }
      } else {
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
    setIsAuth(false);
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    localStorage.removeItem('adminCurrentTab'); // Clear tab preference on logout
    setForm({ name: '', email: '', password: '', confirm: '' });
    setTab('dashboard');
    setStats(null); // Clear stats on logout
  };

  // Tab content mockups
  const renderTab = () => {
    switch (tab) {
      case 'dashboard':
        const currentStats = getStatsData(stats);
        return (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {currentStats.map(stat => (
                <div key={stat.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-gray-600 mb-1 truncate">{stat.label}</p>
                      <p className="text-xl sm:text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className="ml-4 p-2 sm:p-3 bg-blue-50 rounded-full flex-shrink-0">
                      <div className="text-blue-600 text-lg sm:text-xl">{stat.icon}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Performance Charts Section */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* School Performance Chart */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-3 sm:space-y-0">
                  <h3 className="text-lg font-semibold text-gray-900">School Performance</h3>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                      <span className="text-gray-600">This Week</span>
                      <span className="font-semibold text-gray-900 ml-2">1,245</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                      <span className="text-gray-600">Last Week</span>
                      <span className="font-semibold text-gray-900 ml-2">1,356</span>
                    </div>
                  </div>
                </div>
                <div className="h-48 sm:h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <span className="text-gray-500 text-sm sm:text-base">Chart Area - Performance Data</span>
                </div>
              </div>

              {/* School Overview Chart */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-3 sm:space-y-0">
                  <h3 className="text-lg font-semibold text-gray-900">School Overview</h3>
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    <button className="px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium text-blue-600 bg-blue-50 rounded-lg">Week</button>
                    <button className="px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-700">Month</button>
                    <button className="px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-700">Year</button>
                    <button className="px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-700">All</button>
                  </div>
                </div>
                <div className="h-48 sm:h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <span className="text-gray-500 text-sm sm:text-base">Chart Area - Overview Data</span>
                </div>
              </div>
            </div>

            {/* Show pending approvals if available */}
            {stats?.pending_approvals && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 sm:p-6">
                <h3 className="text-lg font-bold text-yellow-700 mb-4">Pending Approvals</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-yellow-600">{stats.pending_approvals.courses}</div>
                    <div className="text-xs sm:text-sm text-gray-600">Courses</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-yellow-600">{stats.pending_approvals.instructors}</div>
                    <div className="text-xs sm:text-sm text-gray-600">Instructors</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-yellow-600">{stats.pending_approvals.assignments}</div>
                    <div className="text-xs sm:text-sm text-gray-600">Assignments</div>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">Platform Control</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Global settings & configuration</li>
                  <li>• System status & analytics</li>
                  <li>• Custom CMS pages</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">User Management</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• View, approve instructors</li>
                  <li>• Manual student enrollment</li>
                  <li>• Bulk import/export</li>
                  <li>• Content moderation</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 md:col-span-2 xl:col-span-1">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">Course Control</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Create, edit, delete courses</li>
                  <li>• Manage categories & tags</li>
                  <li>• Approve course submissions</li>
                  <li>• Assign instructors</li>
                </ul>
              </div>
            </div>
          </div>
        );
      case 'students':
        return (
          <div className="space-y-6">
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex-1 max-w-md">
                <input
                  type="text"
                  placeholder="Search students..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
                  Manual Enrollment
                </button>
                <button
                  onClick={fetchStudents}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
                  disabled={loadingData}
                >
                  {loadingData ? 'Loading...' : 'Refresh'}
                </button>
              </div>
            </div>
           
            {loadingData ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center space-x-2 text-blue-600">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                  <span>Loading students...</span>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                {/* Table for medium/large screens */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {getPaginatedStudents().length === 0 ? (
                        <tr>
                          <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                            No students found
                          </td>
                        </tr>
                      ) : (
                        getPaginatedStudents().map((student, index) => (
                          <tr key={student._id || index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                  <span className="text-blue-600 font-medium text-sm">
                                    {(student.name || 'Unknown').charAt(0).toUpperCase()}
                                  </span>
                                </div>
                                <div className="ml-3">
                                  <div className="text-sm font-medium text-gray-900">{student.name || 'Unknown'}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {student.email || 'No email'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                Active
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {student.created_at ? new Date(student.created_at).toLocaleDateString() : 'Unknown'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => openModal('Edit', 'Student', student.name, student)}
                                  className="text-blue-600 hover:text-blue-900"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => openModal('Remove', 'Student', student.name, student)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  Remove
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="sm:hidden space-y-4 p-4">
                  {getPaginatedStudents().length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      No students found
                    </div>
                  ) : (
                    getPaginatedStudents().map((student, index) => (
                      <div key={student._id || index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-blue-600 font-medium text-sm">
                                {(student.name || 'Unknown').charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">{student.name || 'Unknown'}</div>
                              <div className="text-sm text-gray-500">{student.email || 'No email'}</div>
                              <div className="text-xs text-gray-400 mt-1">
                                Joined: {student.created_at ? new Date(student.created_at).toLocaleDateString() : 'Unknown'}
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => openModal('Edit', 'Student', student.name, student)}
                              className="text-blue-600 text-sm"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => openModal('Remove', 'Student', student.name, student)}
                              className="text-red-600 text-sm"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Pagination */}
                {totalStudents > studentsPerPage && (
                  <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-700">
                        Showing {((currentPage - 1) * studentsPerPage) + 1} to {Math.min(currentPage * studentsPerPage, totalStudents)} of {totalStudents} students
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={handlePrevPage}
                          disabled={currentPage === 1}
                          className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Previous
                        </button>
                       
                        {[...Array(totalPages)].map((_, index) => {
                          const pageNumber = index + 1;
                          if (pageNumber === 1 || pageNumber === totalPages || (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)) {
                            return (
                              <button
                                key={pageNumber}
                                onClick={() => handlePageChange(pageNumber)}
                                className={`px-3 py-1 text-sm border rounded-lg ${
                                  currentPage === pageNumber
                                    ? 'bg-blue-600 text-white border-blue-600'
                                    : 'border-gray-300 hover:bg-gray-100'
                                }`}
                              >
                                {pageNumber}
                              </button>
                            );
                          } else if (pageNumber === currentPage - 2 || pageNumber === currentPage + 2) {
                            return <span key={pageNumber} className="text-gray-400">...</span>;
                          }
                          return null;
                        })}
                       
                        <button
                          onClick={handleNextPage}
                          disabled={currentPage === totalPages}
                          className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      case 'courses':
        return (
          <div className="space-y-6">
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-purple-700 mb-1">Manage Courses</h3>
                <p className="text-sm text-gray-600">Create, edit, and manage all courses</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/createcourse">
                  <button className="w-full sm:w-auto px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Course
                  </button>
                </Link>
                <button
                  onClick={fetchCourses}
                  className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
                  disabled={loadingData}
                >
                  {loadingData ? 'Loading...' : 'Refresh'}
                </button>
              </div>
            </div>
           
            {loadingData ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center space-x-2 text-purple-600">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600"></div>
                  <span>Loading courses...</span>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                {/* Table for medium/large screens */}
                <div className="hidden lg:block overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-purple-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Instructor</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {courses.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                            No courses found
                          </td>
                        </tr>
                      ) : (
                        courses.map(c => (
                          <tr key={c.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">{c.title}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {c.category || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              ₹{c.price || 0}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {c.instructor_name || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                c.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {c.published ? 'Active' : 'Pending'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => openModal('Edit', 'Course', c.title, c)}
                                  className="text-blue-600 hover:text-blue-900"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => openModal('Delete', 'Course', c.title, c)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
               
                {/* Cards for small/medium screens */}
                <div className="lg:hidden space-y-4 p-4">
                  {courses.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      No courses found
                    </div>
                  ) : (
                    courses.map(c => (
                      <div key={c.id} className="bg-purple-50 rounded-lg p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-lg text-purple-700 truncate">{c.title}</h4>
                            <div className="mt-2 space-y-1">
                              <div className="flex items-center text-sm text-gray-600">
                                <span className="font-medium w-20">Category:</span>
                                <span>{c.category || 'N/A'}</span>
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <span className="font-medium w-20">Price:</span>
                                <span className="font-bold text-gray-900">₹{c.price || 0}</span>
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <span className="font-medium w-20">Instructor:</span>
                                <span>{c.instructor_name || 'N/A'}</span>
                              </div>
                            </div>
                          </div>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            c.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {c.published ? 'Active' : 'Pending'}
                          </span>
                        </div>
                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={() => openModal('Edit', 'Course', c.title, c)}
                            className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => openModal('Delete', 'Course', c.title, c)}
                            className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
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
            <div className="mb-4 hidden sm:flex gap-4">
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
        return (
          <div className="space-y-6">
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-green-700 mb-1">Manage Instructors</h3>
                <p className="text-sm text-gray-600">Add, edit, and manage all instructors</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/add-instructor">
                  <button className="w-full sm:w-auto px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Instructor
                  </button>
                </Link>
                <button
                  onClick={fetchInstructors}
                  className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
                  disabled={loadingData}
                >
                  {loadingData ? 'Loading...' : 'Refresh'}
                </button>
              </div>
            </div>
           
            {loadingData ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center space-x-2 text-green-600">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
                  <span>Loading instructors...</span>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                {/* Table for medium/large screens */}
                <div className="hidden lg:block overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-green-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Instructor</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {instructors.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                            No instructors found
                          </td>
                        </tr>
                      ) : (
                        instructors.map(i => (
                          <tr key={i._id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                  <span className="text-green-600 font-medium text-sm">
                                    {(i.name || 'Unknown').charAt(0).toUpperCase()}
                                  </span>
                                </div>
                                <div className="ml-3">
                                  <div className="text-sm font-medium text-gray-900">{i.name || 'Unknown'}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {i.email}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                i.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                                {i.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {i.created_at ? new Date(i.created_at).toLocaleDateString() : 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => openModal('Edit', 'Instructor', i.name || i.email, i)}
                                  className="text-blue-600 hover:text-blue-900"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => openModal('Remove', 'Instructor', i.name || i.email, i)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  Remove
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
               
                {/* Cards for small/medium screens */}
                <div className="lg:hidden space-y-4 p-4">
                  {instructors.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      No instructors found
                    </div>
                  ) : (
                    instructors.map(i => (
                      <div key={i._id} className="bg-green-50 rounded-lg p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-3 flex-1 min-w-0">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-green-600 font-medium">
                                {(i.name || 'Unknown').charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="font-bold text-lg text-green-700 truncate">{i.name || 'Unknown'}</h4>
                              <div className="mt-1 space-y-1">
                                <div className="text-sm text-gray-600 truncate">{i.email}</div>
                                <div className="text-xs text-gray-500">
                                  Joined: {i.created_at ? new Date(i.created_at).toLocaleDateString() : 'N/A'}
                                </div>
                              </div>
                            </div>
                          </div>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            i.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {i.status}
                          </span>
                        </div>
                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={() => openModal('Edit', 'Instructor', i.name || i.email, i)}
                            className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => openModal('Remove', 'Instructor', i.name || i.email, i)}
                            className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        );
      case 'certificates':
        const certificates = [
          { id: 1, title: 'Spoken English Mastery Certificate', student: 'Mohd Soyeb', status: 'Issued', date: '2024-01-15' },
          { id: 2, title: 'IELTS Preparation Certificate', student: 'Amit', status: 'Pending', date: '2024-01-20' },
        ];
        return (
          <div className="space-y-6">
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-yellow-700 mb-1">Manage Certificates</h3>
                <p className="text-sm text-gray-600">Issue, view, and manage certificates</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setCertificateUploadModal(true)}
                  className="w-full sm:w-auto px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <FaCertificate className="w-4 h-4" />
                  Add Certificate
                </button>
              </div>
            </div>
           
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              {/* Table for medium/large screens */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-yellow-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Certificate</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {certificates.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                          No certificates found
                        </td>
                      </tr>
                    ) : (
                      certificates.map(c => (
                        <tr key={c.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                                <FaCertificate className="w-5 h-5 text-yellow-600" />
                              </div>
                              <div className="ml-3">
                                <div className="text-sm font-medium text-gray-900">{c.title}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {c.student}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              c.status === 'Issued' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {c.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(c.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              {c.status === 'Issued' ? (
                                <>
                                  <button
                                    onClick={() => openModal('View', 'Certificate', c.title)}
                                    className="text-yellow-600 hover:text-yellow-900"
                                  >
                                    View
                                  </button>
                                  <button
                                    onClick={() => openModal('Revoke', 'Certificate', c.title)}
                                    className="text-red-600 hover:text-red-900"
                                  >
                                    Revoke
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    onClick={() => openModal('Issue', 'Certificate', c.title)}
                                    className="text-green-600 hover:text-green-900"
                                  >
                                    Issue
                                  </button>
                                  <button
                                    onClick={() => openModal('Reject', 'Certificate', c.title)}
                                    className="text-red-600 hover:text-red-900"
                                  >
                                    Reject
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
             
              {/* Cards for small/medium screens */}
              <div className="lg:hidden space-y-4 p-4">
                {certificates.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No certificates found
                  </div>
                ) : (
                  certificates.map(c => (
                    <div key={c.id} className="bg-yellow-50 rounded-lg p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3 flex-1 min-w-0">
                          <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <FaCertificate className="w-6 h-6 text-yellow-600" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h4 className="font-bold text-lg text-yellow-700 truncate">{c.title}</h4>
                            <div className="mt-1 space-y-1">
                              <div className="text-sm text-gray-600">Student: {c.student}</div>
                              <div className="text-xs text-gray-500">
                                Date: {new Date(c.date).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                        </div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          c.status === 'Issued' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {c.status}
                        </span>
                      </div>
                      <div className="flex gap-2 pt-2">
                        {c.status === 'Issued' ? (
                          <>
                            <button
                              onClick={() => openModal('View', 'Certificate', c.title)}
                              className="flex-1 bg-yellow-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-yellow-700 transition-colors"
                            >
                              View
                            </button>
                            <button
                              onClick={() => openModal('Revoke', 'Certificate', c.title)}
                              className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                            >
                              Revoke
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => openModal('Issue', 'Certificate', c.title)}
                              className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                            >
                              Issue
                            </button>
                            <button
                              onClick={() => openModal('Reject', 'Certificate', c.title)}
                              className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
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
                  {isRegister ? 'Create Admin Account' : 'Login'}
                </>
              )}
            </button>
          </form>
          <div className="mt-4 text-center">
            {adminExists && !isRegister && (
              <p className="text-sm text-gray-600">
                Admin account exists. Please login with your credentials.
              </p>
            )}
            {adminExists && isRegister && (
              <button
                className="text-blue-600 hover:underline text-sm"
                onClick={() => { setIsRegister(false); setError(''); }}
                disabled={loading}
              >
                Already have an admin account? Login
              </button>
            )}
            {!adminExists && (
              <p className="text-sm text-gray-600">
                No admin account found. Please create the first admin account.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Main admin panel UI
  return (
    <div className="min-h-screen w-full bg-gray-50 flex overflow-hidden">
      {/* Mobile menu overlay */}
      <div className={`fixed inset-0 z-40 lg:hidden ${tab === 'mobile-menu' ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setTab('dashboard')}></div>
        <nav className="relative flex-1 flex flex-col max-w-xs w-full sm:max-w-sm bg-gradient-to-b from-purple-600 to-blue-700 shadow-xl">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              onClick={() => setTab('dashboard')}
              className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <span className="sr-only">Close sidebar</span>
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
         
          {/* Mobile Header */}
          <div className="flex-shrink-0 flex items-center px-3 sm:px-4 py-3 sm:py-4 border-b border-purple-500">
            <img src="/Logo3.png" alt="Logo" className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg" />
            <span className="ml-2 sm:ml-3 text-white text-base sm:text-lg font-bold truncate">Younus LMS</span>
          </div>
         
          {/* Mobile Navigation */}
          <div className="mt-4 sm:mt-5 flex-1 h-0 overflow-y-auto">
            <nav className="px-2 space-y-1">
              {tabs.map(t => (
                <button
                  key={t.key}
                  onClick={() => handleTabChange(t.key)}
                  className={`group w-full flex items-center px-2 py-2.5 sm:py-2 text-sm font-medium rounded-md transition-colors ${
                    tab === t.key
                      ? 'bg-purple-800 text-white'
                      : 'text-purple-100 hover:bg-purple-700 hover:text-white'
                  }`}
                >
                  <span className="mr-3">{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </nav>
          </div>
         
          {/* Mobile Logout */}
          <div className="flex-shrink-0 p-3 sm:p-4">
            <button
              onClick={handleLogout}
              className="group w-full flex items-center px-2 py-2.5 sm:py-2 text-sm font-medium text-purple-100 rounded-md hover:bg-red-600 hover:text-white transition-colors"
            >
              <FaSignOutAlt className="mr-3" />
              Logout
            </button>
          </div>
        </nav>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 xl:w-72 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-b from-purple-600 to-blue-700 shadow-xl">
          {/* Desktop Header */}
          <div className="flex items-center h-16 flex-shrink-0 px-4 border-b border-purple-500">
            <img src="/Logo3.png" alt="Logo" className="h-8 w-8 rounded-lg" />
            <span className="ml-3 text-white text-xl font-bold">Younus LMS</span>
          </div>
         
          {/* Desktop Navigation */}
          <div className="flex-1 flex flex-col overflow-y-auto">
            <nav className="flex-1 px-2 py-4 space-y-1">
              <div className="px-3 text-xs font-semibold text-purple-200 uppercase tracking-wider mb-3">
                Navigation
              </div>
              {tabs.map(t => (
                <button
                  key={t.key}
                  onClick={() => handleTabChange(t.key)}
                  className={`group w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    tab === t.key
                      ? 'bg-purple-800 text-white shadow-lg border-r-4 border-orange-400'
                      : 'text-purple-100 hover:bg-purple-700 hover:text-white'
                  }`}
                >
                  <span className="mr-3">{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </nav>
           
            {/* Desktop Logout */}
            <div className="flex-shrink-0 p-4">
              <button
                onClick={handleLogout}
                className="group w-full flex items-center px-3 py-2 text-sm font-medium text-purple-100 rounded-lg hover:bg-red-600 hover:text-white transition-all duration-200"
              >
                <FaSignOutAlt className="mr-3" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64 xl:pl-72 flex flex-col flex-1 min-w-0">
        {/* Mobile header */}
        <div className="sticky top-0 z-10 lg:hidden pl-1 pt-1 sm:pl-3 sm:pt-3 bg-white shadow-sm">
          <button
            onClick={() => setTab('mobile-menu')}
            className="-ml-0.5 -mt-0.5 h-10 w-10 sm:h-12 sm:w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500"
          >
            <span className="sr-only">Open sidebar</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Page header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="flex items-center justify-between h-14 sm:h-16">
              <div className="flex items-center min-w-0 flex-1">
                <div className="ml-2 sm:ml-4 lg:ml-0 min-w-0">
                  <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 flex items-center">
                    <span className="mr-1.5 sm:mr-2 text-base sm:text-lg lg:text-xl">📊</span>
                    <span className="hidden sm:inline truncate">{tabs.find(t => t.key === tab)?.label || 'Dashboard'}</span>
                    <span className="sm:hidden truncate">{(tabs.find(t => t.key === tab)?.label || 'Dashboard').split(' ')[0]}</span>
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-500 mt-0.5 sm:mt-1 hidden md:block truncate">Manage your learning management system</p>
                </div>
              </div>
             
              {/* Header actions */}
              <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-4 flex-shrink-0">
                <button className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-500 transition-colors rounded-lg hover:bg-gray-100">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-12" />
                  </svg>
                </button>
                <button className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-500 transition-colors rounded-lg hover:bg-gray-100">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs sm:text-sm font-medium">A</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 py-4 sm:py-6">
            {renderTab()}
          </div>
        </main>
      </div>

      {/* Modals */}
      <ActionModal
        open={modal.open}
        onClose={closeModal}
        action={modal.action}
        type={modal.type}
        name={modal.name}
        onConfirm={confirmModal}
        userData={modal.userData}
        onEditSubmit={handleUserUpdate}
      />
      <CertificateUploadModal
        open={certificateUploadModal}
        onClose={() => setCertificateUploadModal(false)}
        onUpload={handleCertificateUpload}
      />
    </div>
  );
}

export default AdminPanel;
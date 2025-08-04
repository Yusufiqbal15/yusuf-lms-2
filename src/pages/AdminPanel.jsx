
import { useEffect, useState } from 'react';
import { FaBookOpen, FaCertificate, FaChalkboardTeacher, FaClipboardCheck, FaSignInAlt, FaSignOutAlt, FaUserPlus, FaUsers, FaUserShield } from 'react-icons/fa';
import { Link } from 'react-router-dom';
// Modal component for admin actions
function ActionModal({ open, onClose, action, type, name, onConfirm, userData, onEditSubmit }) {
  const [editForm, setEditForm] = useState({ name: '', email: '', role: '', title: '', category: '', status: '' });
  const [loading, setLoading] = useState(false);

  // Initialize edit form when modal opens for edit action
  useEffect(() => {
    if (open && action === 'Edit' && userData) {
      if (type === 'Course') {
        setEditForm({
          title: userData.title || '',
          category: userData.category || '',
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
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border-t-4 border-yellow-400 animate-fadeIn">
          <h3 className="text-xl font-bold text-yellow-700 mb-4 text-center">Edit {type}</h3>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            {type === 'Course' ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={editForm.status}
                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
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
            <div className="flex justify-center gap-4 mt-6">
              <button 
                type="submit" 
                className="px-5 py-2 rounded font-bold text-white shadow bg-yellow-500 hover:bg-yellow-600 transition disabled:opacity-50"
                disabled={loading}
              >
                {loading ? 'Updating...' : 'Update'}
              </button>
              <button 
                type="button"
                className="px-5 py-2 rounded font-bold text-gray-700 bg-gray-200 hover:bg-gray-300 shadow transition" 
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border-t-4 border-green-400 animate-fadeIn">
        <h3 className="text-xl font-bold text-green-700 mb-4 text-center">{action} {type}</h3>
        <div className="text-gray-700 text-center mb-6">
          Are you sure you want to <span className="font-semibold text-green-700">{action.toLowerCase()}</span> <span className="font-semibold">{type}</span> <span className="font-semibold text-blue-700">'{name}'</span>?
        </div>
        <div className="flex justify-center gap-4">
          <button 
            className={`px-5 py-2 rounded font-bold text-white shadow ${color} hover:opacity-90 transition disabled:opacity-50`} 
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Processing...' : action}
          </button>
          <button 
            className="px-5 py-2 rounded font-bold text-gray-700 bg-gray-200 hover:bg-gray-300 shadow transition" 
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg border-t-4 border-yellow-400 animate-fadeIn max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-bold text-yellow-700 mb-6 text-center">Upload Certificate</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Certificate Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Certificate Title *</label>
            <input
              type="text"
              name="title"
              placeholder="e.g., React Development Certificate"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-300"
              value={certificateForm.title}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Student Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Student Email *</label>
            <input
              type="email"
              name="studentEmail"
              placeholder="student@example.com"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-300"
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
  { key: 'dashboard', label: 'Dashboard', icon: <FaUserShield className="inline mr-1" /> },
  { key: 'students', label: 'Manage Students', icon: <FaUsers className="inline mr-1" /> },
  { key: 'courses', label: 'Manage Courses', icon: <FaBookOpen className="inline mr-1" /> },
  { key: 'assignments', label: 'Manage Assignments', icon: <FaClipboardCheck className="inline mr-1" /> },
  { key: 'instructors', label: 'Manage Instructors', icon: <FaChalkboardTeacher className="inline mr-1" /> },
  { key: 'certificates', label: 'Certificates', icon: <FaCertificate className="inline mr-1" /> },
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
          <div>
            <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mb-12">
              {currentStats.map(stat => (
                <div key={stat.id} className="bg-white border border-blue-100 p-7 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-2xl transition-shadow duration-300">
                  <div className="mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-blue-900 mb-1">{stat.value}</div>
                  <div className="text-base text-gray-600 text-center font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
            
            {/* Show pending approvals if available */}
            {stats?.pending_approvals && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mb-8">
                <h3 className="text-lg font-bold text-yellow-700 mb-4">Pending Approvals</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">{stats.pending_approvals.courses}</div>
                    <div className="text-sm text-gray-600">Courses</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">{stats.pending_approvals.instructors}</div>
                    <div className="text-sm text-gray-600">Instructors</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">{stats.pending_approvals.assignments}</div>
                    <div className="text-sm text-gray-600">Assignments</div>
                  </div>
                </div>
              </div>
            )}
            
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
        return (
          <div className="bg-white rounded-xl p-8 shadow">
            <h3 className="text-xl font-bold text-blue-700 mb-6">Manage Students</h3>
            <div className="mb-4 flex gap-4">
              <input type="text" placeholder="Search students..." className="border px-3 py-2 rounded w-1/2" />
              <button className="bg-green-500 text-white px-4 py-2 rounded font-semibold">Manual Enrollment</button>
              <button 
                onClick={fetchStudents}
                className="bg-blue-500 text-white px-4 py-2 rounded font-semibold"
                disabled={loadingData}
              >
                {loadingData ? 'Loading...' : 'Refresh'}
              </button>
            </div>
            
            {loadingData ? (
              <div className="text-center py-8">
                <div className="text-blue-600">Loading students...</div>
              </div>
            ) : (
              <>
                {/* Table for medium/large screens */}
                <div className="hidden sm:block">
                  <table className="w-full text-left border-collapse mb-6">
                    <thead>
                      <tr className="bg-blue-50">
                        <th className="py-2 px-4">Name</th>
                        <th className="py-2 px-4">Email</th>
                        <th className="py-2 px-4">Status</th>
                        <th className="py-2 px-4">Joined</th>
                        <th className="py-2 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.length > 0 ? students.map(s => (
                        <tr key={s._id}>
                          <td className="py-2 px-4">{s.name || 'N/A'}</td>
                          <td className="py-2 px-4">{s.email}</td>
                          <td className="py-2 px-4">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${s.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {s.status}
                            </span>
                          </td>
                          <td className="py-2 px-4">
                            {s.created_at ? new Date(s.created_at).toLocaleDateString() : 'N/A'}
                          </td>
                          <td className="py-2 px-4 flex gap-2">
                            <button 
                              className="bg-yellow-400 text-white px-3 py-1 rounded text-xs hover:bg-yellow-500 transition" 
                              onClick={() => openModal('Edit', 'Student', s.name || s.email, s)}
                            >
                              Edit
                            </button>
                            <button 
                              className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600 transition" 
                              onClick={() => openModal('Remove', 'Student', s.name || s.email, s)}
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan="5" className="py-8 text-center text-gray-500">
                            No students found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                
                {/* Cards for small screens */}
                <div className="sm:hidden grid grid-cols-1 gap-4">
                  {students.length > 0 ? students.map(s => (
                    <div key={s._id} className="border rounded-xl shadow p-4 flex flex-col gap-2 bg-blue-50">
                      <div className="font-bold text-lg text-blue-700">{s.name || 'N/A'}</div>
                      <div className="text-sm text-gray-700">Email: {s.email}</div>
                      <div className="text-sm text-gray-700">
                        Status: <span className={`font-semibold ${s.status === 'Active' ? 'text-green-600' : 'text-red-600'}`}>{s.status}</span>
                      </div>
                      <div className="text-sm text-gray-700">
                        Joined: {s.created_at ? new Date(s.created_at).toLocaleDateString() : 'N/A'}
                      </div>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        <button 
                          className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition" 
                          onClick={() => openModal('Edit', 'Student', s.name || s.email, s)}
                        >
                          Edit
                        </button>
                        <button 
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition" 
                          onClick={() => openModal('Remove', 'Student', s.name || s.email, s)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-8 text-gray-500">
                      No students found
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        );
      case 'courses':
        return (
          <div className="bg-white rounded-xl p-8 shadow">
            <h3 className="text-xl font-bold text-purple-700 mb-6">Manage Courses & Categories</h3>
            <div className="mb-4 flex gap-4">
            <Link to="/createcourse"> <button className="bg-green-500 text-white px-4 py-2 rounded font-semibold">Add Course</button> </Link>  
             
              
            </div>
            
            {loadingData ? (
              <div className="text-center py-8">
                <div className="text-purple-600">Loading courses...</div>
              </div>
            ) : (
              <>
                {/* Table for medium/large screens */}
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
                      {courses.length > 0 ? courses.map(c => (
                        <tr key={c.id}>
                          <td className="py-2 px-4">{c.title}</td>
                          <td className="py-2 px-4">{c.category || 'N/A'}</td>
                          <td className="py-2 px-4">{c.instructor || 'N/A'}</td>
                          <td className="py-2 px-4">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${c.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                              {c.published ? 'Active' : 'Pending'}
                            </span>
                          </td>
                          <td className="py-2 px-4 flex gap-2">
                            <button 
                              className="bg-yellow-400 text-white px-3 py-1 rounded text-xs hover:bg-yellow-500 transition" 
                              onClick={() => openModal('Edit', 'Course', c.title, c)}
                            >
                              Edit
                            </button>
                            <button 
                              className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600 transition" 
                              onClick={() => openModal('Delete', 'Course', c.title, c)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan="5" className="py-8 text-center text-gray-500">
                            No courses found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                
                {/* Cards for small screens */}
                <div className="sm:hidden grid grid-cols-1 gap-4">
                  {courses.length > 0 ? courses.map(c => (
                    <div key={c.id} className="border rounded-xl shadow p-4 flex flex-col gap-2 bg-purple-50">
                      <div className="font-bold text-lg text-purple-700">{c.title}</div>
                      <div className="text-sm text-gray-700">Category: {c.category || 'N/A'}</div>
                      <div className="text-sm text-gray-700">Instructor: {c.instructor || 'N/A'}</div>
                      <div className="text-sm text-gray-700">
                        Status: <span className={`font-semibold ${c.published ? 'text-green-600' : 'text-yellow-600'}`}>{c.published ? 'Active' : 'Pending'}</span>
                      </div>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        <button 
                          className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition" 
                          onClick={() => openModal('Edit', 'Course', c.title, c)}
                        >
                          Edit
                        </button>
                        <button 
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition" 
                          onClick={() => openModal('Delete', 'Course', c.title, c)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-8 text-gray-500">
                      No courses found
                    </div>
                  )}
                </div>
              </>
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
        return (
          <div className="bg-white rounded-xl p-8 shadow">
            <h3 className="text-xl font-bold text-green-700 mb-6">Manage Instructors</h3>
            <div className="mb-4 flex gap-4">
              <Link to="/add-instructor">
                <button className="bg-green-500 text-white px-4 py-2 rounded font-semibold">Add Instructor</button>
              </Link>
              <button 
                onClick={fetchInstructors}
                className="bg-blue-500 text-white px-4 py-2 rounded font-semibold"
                disabled={loadingData}
              >
                {loadingData ? 'Loading...' : 'Refresh'}
              </button>
            </div>
            
            {loadingData ? (
              <div className="text-center py-8">
                <div className="text-green-600">Loading instructors...</div>
              </div>
            ) : (
              <>
                {/* Table for medium/large screens */}
                <div className="hidden sm:block">
                  <table className="w-full text-left border-collapse mb-6">
                    <thead>
                      <tr className="bg-green-50">
                        <th className="py-2 px-4">Name</th>
                        <th className="py-2 px-4">Email</th>
                        <th className="py-2 px-4">Status</th>
                        <th className="py-2 px-4">Joined</th>
                        <th className="py-2 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {instructors.length > 0 ? instructors.map(i => (
                        <tr key={i._id}>
                          <td className="py-2 px-4">{i.name || 'N/A'}</td>
                          <td className="py-2 px-4">{i.email}</td>
                          <td className="py-2 px-4">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${i.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {i.status}
                            </span>
                          </td>
                          <td className="py-2 px-4">
                            {i.created_at ? new Date(i.created_at).toLocaleDateString() : 'N/A'}
                          </td>
                          <td className="py-2 px-4 flex gap-2">
                            <button 
                              className="bg-yellow-400 text-white px-3 py-1 rounded text-xs hover:bg-yellow-500 transition" 
                              onClick={() => openModal('Edit', 'Instructor', i.name || i.email, i)}
                            >
                              Edit
                            </button>
                            <button 
                              className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600 transition" 
                              onClick={() => openModal('Remove', 'Instructor', i.name || i.email, i)}
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan="5" className="py-8 text-center text-gray-500">
                            No instructors found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                
                {/* Cards for small screens */}
                <div className="sm:hidden grid grid-cols-1 gap-4">
                  {instructors.length > 0 ? instructors.map(i => (
                    <div key={i._id} className="border rounded-xl shadow p-4 flex flex-col gap-2 bg-green-50">
                      <div className="font-bold text-lg text-green-700">{i.name || 'N/A'}</div>
                      <div className="text-sm text-gray-700">Email: {i.email}</div>
                      <div className="text-sm text-gray-700">
                        Status: <span className={`font-semibold ${i.status === 'Active' ? 'text-green-600' : 'text-red-600'}`}>{i.status}</span>
                      </div>
                      <div className="text-sm text-gray-700">
                        Joined: {i.created_at ? new Date(i.created_at).toLocaleDateString() : 'N/A'}
                      </div>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        <button 
                          className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition" 
                          onClick={() => openModal('Edit', 'Instructor', i.name || i.email, i)}
                        >
                          Edit
                        </button>
                        <button 
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition" 
                          onClick={() => openModal('Remove', 'Instructor', i.name || i.email, i)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-8 text-gray-500">
                      No instructors found
                    </div>
                  )}
                </div>
              </>
            )}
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
              <button 
                onClick={() => setCertificateUploadModal(true)}
                className="bg-green-500 text-white px-4 py-2 rounded font-semibold hover:bg-green-600 transition flex items-center gap-2"
              >
                <FaCertificate className="text-sm" />
                Add Certificate
              </button>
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
              onClick={() => handleTabChange(t.key)}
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
          userData={modal.userData}
          onEditSubmit={handleUserUpdate}
        />
        <CertificateUploadModal
          open={certificateUploadModal}
          onClose={() => setCertificateUploadModal(false)}
          onUpload={handleCertificateUpload}
        />
      </div>
    </div>
  );
}

export default AdminPanel;

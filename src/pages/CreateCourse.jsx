// src/pages/CreateCourse.jsx
import { useState, useEffect } from 'react';

const CreateCourse = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        price: '',
        instructor: '', // Add instructor field
        thumbnail: null,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [instructors, setInstructors] = useState([]);
    const [currentUserRole, setCurrentUserRole] = useState(null);

    // Helper function to get current user role
    const getCurrentUserRole = () => {
        try {
            const token = localStorage.getItem('adminToken') || localStorage.getItem('instructorToken') || localStorage.getItem('authToken');
            if (token) {
                const tokenPayload = JSON.parse(atob(token.split('.')[1]));
                return tokenPayload.role;
            }
        } catch (e) {
            console.log('Could not decode token for role');
        }
        return null;
    };

    // Helper function to get current user info
    const getCurrentUserInfo = () => {
        try {
            const token = localStorage.getItem('adminToken') || localStorage.getItem('instructorToken') || localStorage.getItem('authToken');
            if (token) {
                const tokenPayload = JSON.parse(atob(token.split('.')[1]));
                return {
                    user_id: tokenPayload.user_id,
                    name: tokenPayload.name,
                    email: tokenPayload.email,
                    role: tokenPayload.role
                };
            }
        } catch (e) {
            console.log('Could not decode token for user info');
        }
        return null;
    };

    // Fetch instructors list when component mounts
    useEffect(() => {
        const fetchInstructors = async () => {
            try {
                const token = localStorage.getItem('adminToken') || localStorage.getItem('instructorToken') || localStorage.getItem('authToken');
                if (token) {
                    const currentUser = getCurrentUserInfo();
                    if (currentUser) {
                        setCurrentUserRole(currentUser.role);

                        // If current user is an instructor, auto-select them and don't fetch list
                        if (currentUser.role === 'instructor') {
                            const instructorData = {
                                _id: currentUser.user_id,
                                name: currentUser.name || 'Current Instructor',
                                email: currentUser.email || 'instructor@example.com'
                            };
                            
                            setInstructors([instructorData]);
                            setFormData(prev => ({
                                ...prev,
                                instructor: currentUser.user_id
                            }));
                            console.log('Instructor auto-selected:', instructorData);
                            return;
                        }

                        // If current user is admin, fetch all instructors
                        if (currentUser.role === 'admin') {
                            const response = await fetch('http://127.0.0.1:8000/admin/users/instructor', {
                                headers: {
                                    'Authorization': `Bearer ${token}`,
                                    'Content-Type': 'application/json',
                                },
                            });
                            if (response.ok) {
                                const data = await response.json();
                                console.log('Raw instructors API response:', data);
                                setInstructors(data.users || []);
                                console.log('Instructors loaded for admin:', data.users);
                            } else {
                                console.error('Failed to fetch instructors list');
                            }
                        }
                    }
                } else {
                    setError('Please log in to create a course');
                }
            } catch (error) {
                console.error('Error in fetchInstructors:', error);
                setError('Authentication error. Please log in again.');
            }
        };
        fetchInstructors();
    }, []);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        
        // Special handling for price field to ensure valid decimal input
        if (name === 'price') {
            // Allow empty string, or valid number format
            if (value === '' || /^\d*\.?\d*$/.test(value)) {
                setFormData({
                    ...formData,
                    [name]: value,
                });
            }
            // If invalid format, don't update the field
            return;
        }
        
        setFormData({
            ...formData,
            [name]: files ? files[0] : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // Get authentication token
            const token = localStorage.getItem('adminToken') || localStorage.getItem('instructorToken') || localStorage.getItem('authToken');
            
            if (!token) {
                setError('Please log in to create a course');
                setLoading(false);
                return;
            }

            const currentUser = getCurrentUserInfo();
            if (!currentUser) {
                setError('Unable to get user information. Please log in again.');
                setLoading(false);
                return;
            }

            // Prepare the course data
            let instructor = formData.instructor;
            let instructorName = '';
            
            // For instructors, use their own ID and info
            if (currentUser.role === 'instructor') {
                instructor = currentUser.user_id;
                instructorName = currentUser.name || currentUser.email.split('@')[0];
            } else if (formData.instructor) {
                // For admins with selected instructor
                const selectedInstructor = instructors.find(inst => inst._id === formData.instructor);
                if (selectedInstructor) {
                    // Try different possible name fields
                    instructorName = selectedInstructor.name || 
                                   selectedInstructor.full_name || 
                                   selectedInstructor.username || 
                                   selectedInstructor.email?.split('@')[0] || 
                                   'Unknown Instructor';
                } else {
                    instructorName = 'Unknown Instructor';
                }
                console.log('Selected instructor:', selectedInstructor);
                console.log('Instructor name will be:', instructorName);
            } else {
                setError('Please select an instructor for this course');
                setLoading(false);
                return;
            }

            // Validate and parse price
            const priceValue = parseFloat(formData.price);
            if (isNaN(priceValue) || priceValue < 0) {
                setError('Please enter a valid price (0 or greater)');
                setLoading(false);
                return;
            }

            const courseData = {
                title: formData.title,
                description: formData.description,
                category: formData.category,
                price: priceValue,
                instructor: instructor,
                instructor_name: instructorName,
                published: false,
                created_by: currentUser.user_id,
                created_by_role: currentUser.role
            };

            console.log('Sending course data:', courseData);
            console.log('Instructor ID:', instructor);
            console.log('Instructor Name:', instructorName);
            console.log('Available instructors:', instructors);

            // Ensure we at least have a fallback name if needed
            if (!instructorName) {
                if (currentUser.role === 'instructor') {
                    instructorName = currentUser.name || currentUser.email?.split('@')[0] || 'Current Instructor';
                } else {
                    instructorName = 'Instructor';
                }
                console.log('Using fallback instructor name:', instructorName);
            }

            // Submit to backend API
            const response = await fetch('http://127.0.0.1:8000/courses/', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(courseData)
            });

            const result = await response.json();

            if (response.ok) {
                console.log('Course created successfully:', result);
                
                // Show success message based on user role
                const successMessage = currentUser.role === 'instructor' 
                    ? '✅ Your course has been created successfully!' 
                    : '✅ Course created successfully!';
                    
                alert(successMessage);
                
                // Reset form
                setFormData({
                    title: '',
                    description: '',
                    category: '',
                    price: '',
                    instructor: currentUser.role === 'instructor' ? currentUser.user_id : '',
                    thumbnail: null,
                });
                
                // For instructors, suggest navigation to their dashboard
                if (currentUser.role === 'instructor') {
                    const goToDashboard = confirm('Would you like to go to your instructor dashboard?');
                    if (goToDashboard) {
                        window.location.href = '/instructor-dashboard';
                    }
                }
            } else {
                console.error('Failed to create course:', result);
                setError(result.detail || 'Failed to create course');
            }
        } catch (error) {
            console.error('Error creating course:', error);
            setError('Failed to connect to server. Please try again.');
        } finally {
            setLoading(false);
        }
    };





    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-green-100">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 drop-shadow-lg flex items-center justify-center gap-2">
                    🎓 {currentUserRole === 'instructor' ? 'Create Your Course' : 'Create New Course'}
                </h2>
                
                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                        <div className="text-red-700 text-sm">{error}</div>
                    </div>
                )}

                {currentUserRole === 'instructor' && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                        <div className="text-blue-700 text-sm">
                            <strong>Welcome Instructor!</strong> You're creating a course that will be assigned to you automatically.
                        </div>
                    </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Course Title <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            name="title"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            disabled={loading}
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition disabled:opacity-50"
                            placeholder="e.g. Mastering React.js"
                        />
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Description <span className="text-red-500">*</span></label>
                        <textarea
                            name="description"
                            rows="4"
                            required
                            value={formData.description}
                            onChange={handleChange}
                            disabled={loading}
                            className="block w-full border border-green-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition min-h-[40px] bg-white disabled:opacity-50"
                            placeholder="Brief course overview..."
                        ></textarea>
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Category <span className="text-red-500">*</span></label>
                        <select
                            name="category"
                            required
                            value={formData.category}
                            onChange={handleChange}
                            disabled={loading}
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition disabled:opacity-50"
                        >
                            <option value="">-- Select Category --</option>
                            <option value="web">Web Development</option>
                            <option value="design">UI/UX Design</option>
                            <option value="marketing">Digital Marketing</option>
                            <option value="ai">AI & Machine Learning</option>
                            <option value="programming">Programming</option>
                            <option value="business">Business</option>
                            <option value="language">Language Learning</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">
                            Instructor <span className="text-red-500">*</span>
                        </label>
                        {currentUserRole === 'instructor' ? (
                            // For instructors: Show read-only field with their name
                            <div className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-gray-100">
                                {instructors.length > 0 ? `${instructors[0].name} (You)` : 'Loading your information...'}
                            </div>
                        ) : (
                            // For admins: Show dropdown to select instructor
                            <select
                                name="instructor"
                                required
                                value={formData.instructor}
                                onChange={handleChange}
                                disabled={loading}
                                className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition disabled:opacity-50"
                            >
                                <option value="">-- Select Instructor --</option>
                                {instructors.map(instructor => (
                                    <option key={instructor._id} value={instructor._id}>
                                        {instructor.name} ({instructor.email})
                                    </option>
                                ))}
                            </select>
                        )}
                        {currentUserRole === 'admin' && instructors.length === 0 && (
                            <p className="text-sm text-gray-600 mt-2">Loading instructors...</p>
                        )}
                        {currentUserRole === 'instructor' && (
                            <p className="text-sm text-green-600 mt-2">✅ You will be assigned as the instructor for this course.</p>
                        )}
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Price (INR) <span className="text-red-500">*</span></label>
                        <input
                            type="number"
                            name="price"
                            required
                            min="0"
                            step="any"
                            value={formData.price}
                            onChange={handleChange}
                            disabled={loading}
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition disabled:opacity-50"
                            placeholder="e.g. 999.99"
                        />
                        <p className="text-sm text-gray-600 mt-2">Enter price in rupees. Decimal values like 299.99 are fully supported and stored as-is.</p>
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Thumbnail</label>
                        <input
                            type="file"
                            name="thumbnail"
                            accept="image/*"
                            onChange={handleChange}
                            disabled={loading}
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg cursor-pointer bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition disabled:opacity-50"
                        />
                        <p className="text-sm text-gray-600 mt-2">Note: File upload functionality requires additional backend setup</p>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg flex items-center gap-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                Creating Course...
                            </>
                        ) : (
                            <>
                                🚀 {currentUserRole === 'instructor' ? 'Create My Course' : 'Create Course'}
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateCourse;

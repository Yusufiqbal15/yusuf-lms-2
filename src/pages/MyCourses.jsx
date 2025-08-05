import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const MyCourses = () => {
    console.log('🎯 MyCourses component is rendering...');
    
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    console.log('📊 Current state:', { 
        coursesLength: courses.length, 
        loading, 
        error 
    });

    useEffect(() => {
        console.log('🔄 useEffect triggered - calling fetchEnrolledCourses');
        fetchEnrolledCourses();
    }, []);

    const fetchEnrolledCourses = async () => {
        try {
            console.log('🔍 Starting fetchEnrolledCourses...');
            const token = localStorage.getItem('token');
            console.log('📝 Token exists:', !!token);
            console.log('📝 Token preview:', token ? token.substring(0, 30) + '...' : 'No token');
            
            if (!token) {
                console.log('❌ No token found, showing login error');
                setError('Please login to view your courses');
                setLoading(false);
                return;
            }

            console.log('🚀 Making API call to: http://127.0.0.1:8000/dashboard/my-courses');
            const response = await fetch('http://127.0.0.1:8000/dashboard/my-courses', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            console.log('📡 API Response status:', response.status);
            console.log('📡 API Response ok:', response.ok);

            if (!response.ok) {
                const errorText = await response.text();
                console.log('❌ API Error response:', errorText);
                
                if (response.status === 401) {
                    console.log('🔐 Unauthorized - removing token');
                    localStorage.removeItem('token');
                    setError('Your session has expired. Please login again.');
                    return;
                }
                
                throw new Error(`Failed to fetch enrolled courses: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            console.log('✅ API Success - Full response data:', data);
            console.log('📚 Courses array:', data.courses);
            console.log('📊 Number of courses:', data.courses ? data.courses.length : 0);
            
            setCourses(data.courses || []);
            
            if (!data.courses || data.courses.length === 0) {
                console.log('⚠️ No courses found for this student');
            }
            
        } catch (err) {
            console.error('💥 Fetch error:', err);
            setError(err.message);
        } finally {
            console.log('🏁 Setting loading to false');
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500 mx-auto"></div>
                    <p className="mt-4 text-green-800 font-semibold">Loading your courses...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
                <div className="text-center">
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
                        <p className="font-semibold">Error:</p>
                        <p>{error}</p>
                    </div>
                </div>
            </div>
        );
    }


    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-6xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">🎓 My Courses</h2>
                
                {courses.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
                            <h3 className="text-xl font-semibold text-gray-700 mb-4">No courses enrolled yet</h3>
                            <p className="text-gray-500 mb-6">Start your learning journey by enrolling in courses that interest you.</p>
                            <Link 
                                to="/courses" 
                                className="inline-block bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200"
                            >
                                Browse Courses
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 justify-center">
                        {courses.map(course => (
                            <div
                                key={course.id}
                                className="bg-white border border-green-100 p-0 rounded-2xl shadow-lg flex flex-col hover:shadow-2xl transition-shadow duration-300"
                            >
                                <img
                                    src={course.thumbnail || '/placeholder-course.jpg'}
                                    alt={course.title}
                                    className="w-full h-32 object-cover object-center rounded-t-2xl"
                                />
                                <div className="flex-1 flex flex-col p-5">
                                    <h3 className="text-lg font-semibold text-green-900 mb-1 truncate">{course.title}</h3>
                                    <p className="text-sm text-gray-600 mb-1">
                                        <span className="font-medium text-green-700">Instructor:</span> {course.instructor}
                                    </p>
                                    <p className="text-xs text-gray-500 mb-3">
                                        <span className="font-medium text-green-700">Enrolled:</span> {
                                            course.enrolledDate ? new Date(course.enrolledDate).toLocaleDateString() : 'N/A'
                                        }
                                    </p>
                                    <div className="mb-4">
                                        <div className="w-full bg-green-100 rounded-full h-3">
                                            <div
                                                className="bg-gradient-to-r from-green-400 to-blue-600 h-3 rounded-full flex items-center justify-end pr-2 text-xs text-white font-bold transition-all duration-500"
                                                style={{ width: `${course.progress || 0}%` }}
                                            >
                                                {course.progress || 0}%
                                            </div>
                                        </div>
                                    </div>
                                    <Link
                                        to={`/lesson/${course.id}`}
                                        className="mt-auto inline-block bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-200 text-center"
                                    >
                                        Continue
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyCourses;

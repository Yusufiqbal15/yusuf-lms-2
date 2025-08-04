import { useState, useEffect } from 'react';
import { FaCalendarAlt, FaClock, FaLink, FaUsers, FaVideo, FaSpinner } from 'react-icons/fa';

const CreateSchedule = () => {
  const [schedule, setSchedule] = useState({
    title: '',
    course_id: '',
    date: '',
    time: '',
    duration: '',
    platform: '',
    meeting_link: '',
    description: '',
    max_students: ''
  });

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch instructor's courses on component mount
  useEffect(() => {
    fetchInstructorCourses();
  }, []);

  const fetchInstructorCourses = async () => {
    try {
      const token = localStorage.getItem('instructorToken');
      if (!token) {
        setError('Please login first');
        return;
      }

      const response = await fetch('http://127.0.0.1:8000/instructor/courses', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setCourses(data);
        console.log('Instructor courses:', data);
      } else {
        setError('Failed to fetch courses');
        console.error('Failed to fetch courses, status:', response.status);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
      setError('Failed to connect to server');
    } finally {
      setCoursesLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!schedule.course_id) {
      setError('Please select a course');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const token = localStorage.getItem('instructorToken');
      if (!token) {
        setError('Please login first');
        setLoading(false);
        return;
      }

      const response = await fetch('http://127.0.0.1:8000/instructor/schedule', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(schedule)
      });

      const data = await response.json();

      if (response.ok) {
        alert('Schedule created successfully!');
        // Reset form
        setSchedule({
          title: '',
          course_id: '',
          date: '',
          time: '',
          duration: '',
          platform: '',
          meeting_link: '',
          description: '',
          max_students: ''
        });
        // Go back or navigate to schedules page
        window.history.back();
      } else {
        setError(data.detail || 'Failed to create schedule');
      }
    } catch (error) {
      console.error('Error creating schedule:', error);
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-green-800 sm:text-5xl drop-shadow-md">
            <FaCalendarAlt className="inline-block mr-3 text-green-600" />
            Create Class Schedule
          </h1>
          <div className="mt-4 text-xl text-green-700 font-medium">
            Schedule and manage your upcoming live classes
          </div>
        </div>

        <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-green-500 px-6 py-4">
            <h2 className="text-xl font-bold text-white">Schedule Details</h2>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            {/* Course Selection */}
            <div className="form-group">
              <label className="block text-sm font-semibold text-green-800 mb-2">
                Select Course *
              </label>
              {coursesLoading ? (
                <div className="flex items-center justify-center py-4">
                  <FaSpinner className="animate-spin text-green-600 mr-2" />
                  <span className="text-gray-600">Loading courses...</span>
                </div>
              ) : courses.length === 0 ? (
                <div className="text-gray-500 py-4 text-center border-2 border-gray-100 rounded-xl">
                  No courses found. Please create a course first.
                </div>
              ) : (
                <select
                  value={schedule.course_id}
                  onChange={(e) => setSchedule({...schedule, course_id: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-green-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                  required
                >
                  <option value="">Select a course</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Title */}
            <div className="form-group">
              <label className="block text-sm font-semibold text-green-800 mb-2">
                Class Title *
              </label>
              <input
                type="text"
                value={schedule.title}
                onChange={(e) => setSchedule({...schedule, title: e.target.value})}
                className="w-full px-4 py-3 border-2 border-green-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                placeholder="e.g., Advanced Programming Session"
                required
              />
            </div>

            {/* Date and Time Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaCalendarAlt className="inline mr-2" />
                  Date
                </label>
                <input
                  type="date"
                  value={schedule.date}
                  onChange={(e) => setSchedule({...schedule, date: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-green-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaClock className="inline mr-2" />
                  Time
                </label>
                <input
                  type="time"
                  value={schedule.time}
                  onChange={(e) => setSchedule({...schedule, time: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-green-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                  required
                />
              </div>
            </div>

            {/* Duration and Max Students Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaClock className="inline mr-2" />
                  Duration (minutes) *
                </label>
                <input
                  type="number"
                  value={schedule.duration}
                  onChange={(e) => setSchedule({...schedule, duration: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-green-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                  placeholder="60"
                  min="15"
                  max="480"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaUsers className="inline mr-2" />
                  Maximum Students *
                </label>
                <input
                  type="number"
                  value={schedule.max_students}
                  onChange={(e) => setSchedule({...schedule, max_students: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-green-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                  placeholder="30"
                  min="1"
                  max="1000"
                  required
                />
              </div>
            </div>

            {/* Platform and Meeting Link Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaVideo className="inline mr-2" />
                  Platform *
                </label>
                <select
                  value={schedule.platform}
                  onChange={(e) => setSchedule({...schedule, platform: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-green-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                  required
                >
                  <option value="">Select Platform</option>
                  <option value="zoom">Zoom</option>
                  <option value="gmeet">Google Meet</option>
                  <option value="teams">Microsoft Teams</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaLink className="inline mr-2" />
                  Meeting Link *
                </label>
                <input
                  type="url"
                  value={schedule.meeting_link}
                  onChange={(e) => setSchedule({...schedule, meeting_link: e.target.value})}
                  className="w-full px-4 py-2 border-2 border-green-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                  placeholder="https://..."
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={schedule.description}
                onChange={(e) => setSchedule({...schedule, description: e.target.value})}
                rows="4"
                className="w-full px-4 py-2 border-2 border-green-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                placeholder="Describe what will be covered in this class..."
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="mt-8 flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="px-6 py-3 border-2 border-green-200 text-green-600 rounded-xl hover:bg-green-50 font-semibold transition-all duration-200"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || coursesLoading || courses.length === 0}
                className="px-8 py-3 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-xl hover:from-green-700 hover:to-green-600 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin mr-2" />
                    Creating...
                  </>
                ) : (
                  'Schedule Class'
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Preview Card */}
        {schedule.title && schedule.course_id && (
          <div className="mt-8 bg-white shadow-xl rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-green-500 px-6 py-4">
              <h3 className="text-xl font-bold text-white">Preview</h3>
            </div>
            <div className="p-6">
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 border border-green-100">
                <h4 className="text-2xl font-bold text-green-800 mb-2">{schedule.title}</h4>
                <div className="text-lg text-green-700 mb-4 font-medium">
                  Course: {courses.find(course => course.id === schedule.course_id)?.title || 'Selected Course'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-green-800">
                  <div className="flex items-center space-x-3">
                    <FaCalendarAlt className="text-green-600 text-xl" />
                    <span>{schedule.date} at {schedule.time}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FaClock className="text-green-600 text-xl" />
                    <span>{schedule.duration} minutes</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FaUsers className="text-green-600 text-xl" />
                    <span>Max {schedule.max_students} students</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FaVideo className="text-green-600 text-xl" />
                    <span>Via {schedule.platform}</span>
                  </div>
                </div>
                {schedule.meeting_link && (
                  <div className="mt-4 p-3 bg-white rounded-lg border border-green-100">
                    <div className="flex items-center space-x-2">
                      <FaLink className="text-green-600" />
                      <span className="text-sm text-gray-600">Meeting Link:</span>
                      <a 
                        href={schedule.meeting_link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        {schedule.meeting_link}
                      </a>
                    </div>
                  </div>
                )}
                {schedule.description && (
                  <div className="mt-4 p-4 bg-white rounded-lg border border-green-100">
                    <p className="text-gray-700">{schedule.description}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateSchedule;
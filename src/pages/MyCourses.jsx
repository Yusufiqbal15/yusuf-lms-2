import { Link } from 'react-router-dom';

const courses = [
    {
        id: 1,
        title: 'Spoken English Mastery',
        instructor: 'Ms. Johnson',
        progress: 75,
        enrolledDate: '2025-07-10',
        thumbnail: '/se.jpg'
    },
    {
        id: 2,
        title: 'English Grammar Essentials',
        instructor: 'Mr. Smith',
        progress: 40,
        enrolledDate: '2025-07-15',
        thumbnail: '/eg.jpg'
    },
    {
        id: 3,
        title: 'IELTS Preparation',
        instructor: 'Ms. Patel',
        progress: 60,
        enrolledDate: '2025-07-18',
        thumbnail: '/iel.jpg'
    },
    {
        id: 4,
        title: 'Business English Communication',
        instructor: 'Mr. Brown',
        progress: 20,
        enrolledDate: '2025-07-20',
        thumbnail: '/be.jpg'
    },
    {
        id: 5,
        title: 'English for Kids',
        instructor: 'Ms. Green',
        progress: 90,
        enrolledDate: '2025-07-22',
        thumbnail: '/ek.jpg'
    },
    {
        id: 6,
        title: 'Advanced English Literature',
        instructor: 'Dr. White',
        progress: 10,
        enrolledDate: '2025-07-25',
        thumbnail: '/be.jpg'
    }
];


const MyCourses = () => {


    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-6xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">🎓 My Courses</h2>
                <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 justify-center">
                    {courses.map(course => (
                        <div
                            key={course.id}
                            className="bg-white border border-green-100 p-0 rounded-2xl shadow-lg flex flex-col hover:shadow-2xl transition-shadow duration-300"
                        >
                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-full h-32 object-cover object-center rounded-t-2xl"
                            />
                            <div className="flex-1 flex flex-col p-5">
                                <h3 className="text-lg font-semibold text-green-900 mb-1 truncate">{course.title}</h3>
                                <p className="text-sm text-gray-600 mb-1"><span className="font-medium text-green-700">Instructor:</span> {course.instructor}</p>
                                <p className="text-xs text-gray-500 mb-3"><span className="font-medium text-green-700">Enrolled:</span> {course.enrolledDate}</p>
                                <div className="mb-4">
                                    <div className="w-full bg-green-100 rounded-full h-3">
                                        <div
                                            className="bg-gradient-to-r from-green-400 to-blue-600 h-3 rounded-full flex items-center justify-end pr-2 text-xs text-white font-bold transition-all duration-500"
                                            style={{ width: `${course.progress}%` }}
                                        >
                                            {course.progress}%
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
            </div>
        </div>
    );
};

export default MyCourses;

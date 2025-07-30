
const courses = [
    {
        id: 1,
        title: 'Spoken English Mastery',
        instructor: 'Ms. Johnson',
        price: 799,
        thumbnail: '/se.jpg',
        details: 'Improve your spoken English with interactive sessions, pronunciation practice, and real-life conversations.'
    },
    {
        id: 2,
        title: 'English Grammar Essentials',
        instructor: 'Mr. Smith',
        price: 699,
        thumbnail: '/eg.jpg',
        details: 'Master English grammar rules, sentence structure, tenses, and error correction.'
    },
    {
        id: 3,
        title: 'IELTS Preparation',
        instructor: 'Ms. Patel',
        price: 999,
        thumbnail: '/iel.jpg',
        details: 'Comprehensive IELTS training including reading, writing, listening, and speaking modules.'
    },
    {
        id: 4,
        title: 'Business English Communication',
        instructor: 'Mr. Brown',
        price: 899,
        thumbnail: '/be.jpg',
        details: 'Learn business vocabulary, email writing, presentations, and professional communication skills.'
    },
    {
        id: 5,
        title: 'English for Kids',
        instructor: 'Ms. Green',
        price: 599,
        thumbnail: '/ek.jpg',
        details: 'Fun and engaging English lessons for children, including stories, games, and activities.'
    },
    {
        id: 6,
        title: 'Advanced English Literature',
        instructor: 'Dr. White',
        price: 1099,
        thumbnail: '/iel.jpg',
        details: 'Explore classic and modern English literature, poetry, and critical analysis.'
    },
    {
        id: 7,
        title: 'English Vocabulary Builder',
        instructor: 'Ms. Black',
        price: 699,
        thumbnail: '/be.jpg',
        details: 'Expand your vocabulary with daily words, idioms, and usage examples.'
    },
    {
        id: 8,
        title: 'English Writing Skills',
        instructor: 'Mr. Lee',
        price: 899,
        thumbnail: '/se.jpg',
        details: 'Develop writing skills for essays, reports, creative writing, and academic papers.'
    },
    {
        id: 9,
        title: 'English Conversation Practice',
        instructor: 'Ms. Clark',
        price: 799,
        thumbnail: '/ek.jpg',
        details: 'Practice conversational English with group discussions, role plays, and feedback.'
    },
    {
        id: 10,
        title: 'English Pronunciation Clinic',
        instructor: 'Mr. Adams',
        price: 599,
        thumbnail: '/eg.jpg',
        details: 'Focus on accent reduction, clear pronunciation, and phonetics.'
    }
];


import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BrowseCourse = () => {
    const [openId, setOpenId] = useState(null);
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-6xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">📚 English Class Pvt Ltd - Browse English Courses</h2>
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
                                loading="lazy"
                            />
                            <div className="flex-1 flex flex-col p-5">
                                <h3 className="text-lg font-semibold text-green-900 mb-1 truncate">{course.title}</h3>
                                <p className="text-sm text-gray-600 mb-1"><span className="font-medium text-green-700">Instructor:</span> {course.instructor}</p>
                                <p className="text-xs text-gray-500 mb-3"><span className="font-medium text-green-700">Price:</span> ₹{course.price}</p>
                                <div className="flex flex-col gap-2 mt-auto">
                                    <button
                                        onClick={() => setOpenId(openId === course.id ? null : course.id)}
                                        className="inline-block bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-200 text-center"
                                    >
                                        {openId === course.id ? 'Hide Details' : 'View Details'}
                                    </button>
                                    <button
                                        onClick={() => navigate(`/purchase-course/${course.id}`)}
                                        className="inline-block bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-200 text-center"
                                    >
                                        Purchase
                                    </button>
                                </div>
                                {openId === course.id && (
                                    <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl text-gray-800 text-sm">
                                        <strong>Course Details:</strong> {course.details}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BrowseCourse;

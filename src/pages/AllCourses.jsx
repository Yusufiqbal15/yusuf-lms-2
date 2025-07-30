import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AllCourses = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        // TODO: Replace this with an API call to fetch courses
        const mockCourses = [
            {
                id: '1',
                title: 'Spoken English Mastery',
                category: 'Spoken English',
                price: 1299,
                instructor: 'Ms. Johnson',
            },
            {
                id: '2',
                title: 'English Grammar Essentials',
                category: 'Grammar',
                price: 999,
                instructor: 'Mr. Smith',
            },
            {
                id: '3',
                title: 'IELTS Preparation',
                category: 'Exam Prep',
                price: 1599,
                instructor: 'Ms. Patel',
            },
            {
                id: '4',
                title: 'Business English Communication',
                category: 'Business English',
                price: 1399,
                instructor: 'Mr. Brown',
            },
            {
                id: '5',
                title: 'English for Kids',
                category: 'Kids',
                price: 899,
                instructor: 'Ms. Green',
            },
            {
                id: '6',
                title: 'Advanced English Literature',
                category: 'Literature',
                price: 1499,
                instructor: 'Dr. White',
            },
        ];
        setCourses(mockCourses);
    }, []);

    const handleDelete = (id) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this course?');
        if (confirmDelete) {
            // TODO: API call to delete course
            setCourses(courses.filter(course => course.id !== id));
            alert('✅ Course deleted');
        }
    };

    return (
        <div className="p-6 min-h-screen bg-gray-50">
            <div className="max-w-5xl mx-auto bg-white shadow-md rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-6 text-center">📚 All Courses</h2>

                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-200 text-gray-700">
                            <th className="py-2 px-4">Title</th>
                            <th className="py-2 px-4">Category</th>
                            <th className="py-2 px-4">Price (₹)</th>
                            <th className="py-2 px-4">Instructor</th>
                            <th className="py-2 px-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map(course => (
                            <tr key={course.id} className="border-b hover:bg-gray-50">
                                <td className="py-2 px-4">{course.title}</td>
                                <td className="py-2 px-4">{course.category}</td>
                                <td className="py-2 px-4">{course.price}</td>
                                <td className="py-2 px-4">{course.instructor}</td>
                                <td className="py-2 px-4 text-center">
                                    <Link to={`/edit-course/${course.id}`} className="text-blue-600 hover:underline mr-4">
                                        ✏️ Edit
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(course.id)}
                                        className="text-red-600 hover:underline"
                                    >
                                        🗑️ Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {courses.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-6 text-gray-500">
                                    No courses available.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AllCourses;

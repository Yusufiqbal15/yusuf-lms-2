import { useNavigate, useParams } from 'react-router-dom';

const courses = [
    {
        id: 1,
        title: 'Spoken English Mastery',
        price: 1299,
        thumbnail: '/se.jpg',
    },
    {
        id: 2,
        title: 'English Grammar Essentials',
        price: 999,
        thumbnail: '/eg.jpg',
    },
    {
        id: 3,
        title: 'IELTS Preparation',
        price: 1599,
        thumbnail: '/iel.jpg',
    },
    {
        id: 4,
        title: 'Business English Communication',
        price: 1399,
        thumbnail: '/be.jpg',
    },
    {
        id: 5,
        title: 'English for Kids',
        price: 899,
        thumbnail: '/ek.jpg',
    },
    {
        id: 6,
        title: 'Advanced English Literature',
        price: 1499,
        thumbnail: '/se.jpg',
    }
];

const PurchaseCourse = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const course = courses.find(c => c.id === Number(id));

    const handlePurchase = (e) => {
        e.preventDefault();
        // Dummy purchase logic
        navigate('/thank-you');
    };

    if (!course) {
        return <div className="min-h-screen flex items-center justify-center text-red-600 font-bold">Course not found.</div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-yellow-100">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-yellow-700 mb-8 drop-shadow-lg">🛒 Purchase Course</h2>
                <div className="flex flex-col items-center mb-6">
                    <img src={course.thumbnail} alt={course.title} className="w-32 h-32 object-cover rounded-xl mb-3" />
                    <div className="text-xl font-semibold text-green-900">{course.title}</div>
                    <div className="text-lg text-blue-700 font-bold">₹{course.price}</div>
                </div>
                <form onSubmit={handlePurchase} className="space-y-5">
                    <input type="text" required placeholder="Your Name" className="block w-full border border-yellow-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition" />
                    <input type="email" required placeholder="Email" className="block w-full border border-yellow-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition" />
                    <input type="text" required placeholder="Card Number" className="block w-full border border-yellow-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition" />
                    <button type="submit" className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg">Pay & Enroll</button>
                </form>
            </div>
        </div>
    );
};

export default PurchaseCourse;

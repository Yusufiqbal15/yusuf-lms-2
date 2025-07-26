import { FaBook, FaCertificate, FaChalkboardTeacher, FaClipboardList } from 'react-icons/fa';

const stats = [
  {
    id: 1,
    label: 'Courses Enrolled',
    value: 5,
    icon: <FaBook className="text-green-600 text-2xl" />,
  },
  {
    id: 2,
    label: 'Assignments Submitted',
    value: 12,
    icon: <FaClipboardList className="text-blue-600 text-2xl" />,
  },
  {
    id: 3,
    label: 'Certificates Earned',
    value: 3,
    icon: <FaCertificate className="text-yellow-500 text-2xl" />,
  },
  {
    id: 4,
    label: 'Live Classes Attended',
    value: 8,
    icon: <FaChalkboardTeacher className="text-purple-600 text-2xl" />,
  },
];

const StudentDashboard = () => (
  <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
    <div className="w-full max-w-5xl">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">👩‍🎓 Student Dashboard</h2>
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 justify-center">
        {stats.map(stat => (
          <div
            key={stat.id}
            className="bg-white border border-green-100 p-8 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="mb-3">{stat.icon}</div>
            <div className="text-3xl font-bold text-green-900 mb-1">{stat.value}</div>
            <div className="text-base text-gray-600 text-center font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default StudentDashboard;

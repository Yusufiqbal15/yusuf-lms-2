import { FaCalendarAlt } from 'react-icons/fa';

const schedules = [
  {
    id: 1,
    title: 'React Basics - Live',
    date: '2025-07-28',
    time: '16:00',
    platform: 'Zoom',
    instructor: 'Mohd Soyeb',
    link: 'https://zoom.us/j/123456789',
  },
  {
    id: 2,
    title: 'Python Q&A',
    date: '2025-07-29',
    time: '18:30',
    platform: 'Google Meet',
    instructor: 'Soyeb',
    link: 'https://meet.google.com/xyz-abc-def',
  },
];

const Schedule = () => (
  <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
    <div className="w-full max-w-6xl">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg flex items-center justify-center gap-2">
        <FaCalendarAlt className="text-green-600" /> Class Schedule
      </h2>
      <div className="space-y-8">
        {schedules.map((s) => (
          <div key={s.id} className="bg-green-50 rounded-xl p-5 shadow border border-green-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex-1">
              <div className="text-lg font-semibold text-green-900 mb-1">{s.title}</div>
              <div className="text-sm text-gray-600 mb-1">👨‍🏫 {s.instructor}</div>
              <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                <FaCalendarAlt className="inline mr-1 text-green-400" />
                {s.date} @ {s.time}
              </div>
              <div className="text-xs text-blue-700 mb-1">Platform: <span className="font-semibold">{s.platform}</span></div>
            </div>
            <a
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-200 text-center"
            >
              Join Class
            </a>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Schedule;

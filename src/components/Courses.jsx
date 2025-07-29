import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import vid from '/vid.mp4';

const Courses = () => {
  const navigate = useNavigate();
  const [videoPoster, setVideoPoster] = useState(vid); // Using imported vid as the source for the video
  const [scheduleLink, setScheduleLink] = useState("#schedule-class");
  const [liveLink, setLiveLink] = useState("#join-live-class");

  const scheduleClasses = [
    {
      id: 1,
      subject: "Mathematics",
      description:
        "Advanced calculus and algebra concepts with practical applications",
      teacher: "Mr. Sharma",
      time: "10:00 AM",
      color: "from-green-400 to-green-600",
      icon: (
        <svg
          className="w-12 h-12 sm:w-16 sm:h-16 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
    },
    {
      id: 2,
      subject: "Physics",
      description: "Quantum mechanics and electromagnetic theory fundamentals",
      teacher: "Dr. Patel",
      time: "2:00 PM",
      color: "from-purple-400 to-purple-600",
      icon: (
        <svg
          className="w-12 h-12 sm:w-16 sm:h-16 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
    },
    {
      id: 3,
      subject: "English",
      description: "Literature analysis and advanced grammar concepts",
      teacher: "Ms. Johnson",
      time: "4:00 PM",
      color: "from-indigo-400 to-indigo-600",
      icon: (
        <svg
          className="w-12 h-12 sm:w-16 sm:h-16 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
    },
  ];

  const liveClasses = [
    {
      id: 1,
      subject: "Chemistry",
      description: "Organic chemistry reactions and molecular structures",
      teacher: "Ms. Gupta",
      time: "11:00 AM",
      color: "from-red-400 to-red-600",
      icon: (
        <svg
          className="w-12 h-12 sm:w-16 sm:h-16 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      id: 2,
      subject: "Biology",
      description: "Cell biology and genetics with interactive demonstrations",
      teacher: "Dr. Singh",
      time: "3:00 PM",
      color: "from-orange-400 to-orange-600",
      icon: (
        <svg
          className="w-12 h-12 sm:w-16 sm:h-16 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
          />
        </svg>
      ),
    },
    {
      id: 3,
      subject: "Computer Science",
      description: "Programming fundamentals and data structures",
      teacher: "Mr. Kumar",
      time: "5:00 PM",
      color: "from-teal-400 to-teal-600",
      icon: (
        <svg
          className="w-12 h-12 sm:w-16 sm:h-16 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
  ];

  // State for course data - an array of course objects
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "Web Development Fundamentals",
      description:
        "Learn the basics of HTML, CSS, and JavaScript to build your first websites.",
      image: "/h2.jpg",
      link: "#course-web-dev",
    },
    {
      id: 2,
      title: "Data Science with Python",
      description:
        "Dive into data analysis, machine learning, and visualization using Python.",
     image: "/h3.jpg",
      link: "#course-data-science",
    },
    {
      id: 3,
      title: "Mobile App Development (React Native)",
      description:
        "Build cross-platform mobile applications for iOS and Android.",
      image: "/h4.jpg",
      link: "#course-mobile-app",
    },
    {
      id: 4,
      title: "Cloud Computing Essentials (AWS)",
      description:
        "Understand cloud concepts and deploy applications on Amazon Web Services.",
     image: "/h5.jpg",
      link: "#course-cloud",
    },
    {
      id: 5,
      title: "Digital Marketing Strategies",
      description:
        "Master SEO, SEM, social media marketing, and content creation.",
      image: "/h6.jpg",
      link: "#course-digital-mkt",
    },
    {
      id: 6,
      title: "UI/UX Design Principles",
      description:
        "Create user-friendly and aesthetically pleasing interfaces.",
      image: "/cl.jpg",
      link: "#course-ui-ux",
    },
  ]);

  // Function to handle media error (e.g., if image/video source is broken)
  const handleMediaError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      "https://placehold.co/1280x720/CCCCCC/333333?text=Media+Unavailable";
    if (e.currentTarget.tagName === "VIDEO") {
      e.currentTarget.poster =
        "https://placehold.co/1280x720/CCCCCC/333333?text=Video+Unavailable";
    }
  };

  const [scheduleIndex, setScheduleIndex] = useState(0);
  const [liveIndex, setLiveIndex] = useState(0);
  // Function to handle image error for course cards
  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      "https://placehold.co/400x250/CCCCCC/333333?text=Image+Error";
  };
  const handleScheduleSlide = (direction) => {
    if (direction === 1) {
      setScheduleIndex((prev) => (prev + 1) % scheduleClasses.length);
    } else {
      setScheduleIndex(
        (prev) => (prev - 1 + scheduleClasses.length) % scheduleClasses.length
      );
    }
  };

  const handleLiveSlide = (direction) => {
    if (direction === 1) {
      setLiveIndex((prev) => (prev + 1) % liveClasses.length);
    } else {
      setLiveIndex(
        (prev) => (prev - 1 + liveClasses.length) % liveClasses.length
      );
    }
  };

  const ClassCard = ({ classData, isLive = false }) => (
    <div className="w-full flex-shrink-0">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-full border border-gray-200 transition hover:shadow-2xl">
        <div
          className={`h-28 sm:h-36 bg-gradient-to-r ${classData.color} flex items-center justify-center relative overflow-hidden`}
        >
          <video
            src={isLive ? "/vid1.mp4" : "/vid2.mp4"}
            autoPlay
            muted
            loop
            className="absolute inset-0 w-full h-full object-cover"
            style={{ background: "none" }}
          />
          {isLive && (
            <span className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse z-10">
              LIVE
            </span>
          )}
        </div>
        <div className="p-5 sm:p-6 flex flex-col gap-2">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg md:text-xl font-bold text-gray-900 truncate">
              {classData.subject}
            </h3>
            {isLive && (
              <button
                className="flex-shrink-0 ml-2" title="Join Live Class"
                onClick={() => navigate('/live-class', { state: { classData } })}
              >
                <svg
                  className="w-6 h-6 text-red-600 hover:text-red-700 cursor-pointer transition-colors duration-200"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            )}
          </div>
          <p className="text-sm text-gray-700 mb-2 line-clamp-2">
            {classData.description}
          </p>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700 font-semibold truncate">
              <svg className="inline w-4 h-4 mr-1 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
              {classData.teacher}
            </span>
            <span
              className={`font-mono font-bold ${
                isLive ? "text-red-600" : "text-blue-600"
              }`}
            >
              <svg className="inline w-4 h-4 mr-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" /></svg>
              {classData.time}
            </span>
          </div>
          <button
            className={`mt-3 px-4 py-2 rounded-lg font-semibold text-white shadow transition ${isLive ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"}`}
            onClick={isLive ? () => navigate('/live-class', { state: { classData } }) : undefined}
          >
            {isLive ? "Join Live Class" : "Book Demo"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-blue-50 via-white to-green-50 font-inter mt-12 mb-8">
      {/* Headline Section */}
      <div className="w-full max-w-5xl mx-auto text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-2">
          <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">Explore</span> Our Popular Courses & Live Classes
        </h1>
        <p className="text-lg md:text-xl text-gray-600 font-medium">Learn from experts, join interactive sessions, and boost your career.</p>
      </div>

      {/* Schedule + Live Section in same row */}
      <div className="flex flex-col sm:flex-row gap-8 w-full justify-center items-stretch px-4 sm:px-8 md:px-12 lg:px-16">
        {/* Schedule Section */}
        <div className="flex flex-col w-full sm:w-1/2">
          <h2 className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-xl md:text-2xl font-bold rounded-t-3xl shadow-lg text-center">
            Schedule Free Demo Class
          </h2>
          <div className="w-full p-4 bg-white rounded-b-3xl shadow-xl flex-1 relative border border-blue-100">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${scheduleIndex * 100}%)` }}
              >
                {scheduleClasses.map((classData) => (
                  <ClassCard
                    key={classData.id}
                    classData={classData}
                    isLive={false}
                  />
                ))}
              </div>
            </div>
            <div className="mt-4 flex justify-between">
              <button
                onClick={() => handleScheduleSlide(-1)}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-full shadow hover:bg-blue-700 transition"
              >
                Previous
              </button>
              <button
                onClick={() => handleScheduleSlide(1)}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-full shadow hover:bg-blue-700 transition"
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Live Section */}
        <div className="flex flex-col w-full sm:w-1/2">
          <h2 className="w-full px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white text-xl md:text-2xl font-bold rounded-t-3xl shadow-lg text-center">
            Join Live Free Demo Class
          </h2>
          <div className="w-full p-4 bg-white rounded-b-3xl shadow-xl flex-1 relative border border-red-100">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${liveIndex * 100}%)` }}
              >
                {liveClasses.map((classData) => (
                  <ClassCard
                    key={classData.id}
                    classData={classData}
                    isLive={true}
                  />
                ))}
              </div>
            </div>
            <div className="mt-4 flex justify-between">
              <button
                onClick={() => handleLiveSlide(-1)}
                className="px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-full shadow hover:bg-red-700 transition"
              >
                Previous
              </button>
              <button
                onClick={() => handleLiveSlide(1)}
                className="px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-full shadow hover:bg-red-700 transition"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Class Video Section */}
      <div className="w-11/12 rounded-2xl overflow-hidden shadow-2xl border border-gray-200 mt-12 bg-white">
        <video
          controls
          autoPlay
          muted
          className="w-full h-auto rounded-2xl"
          onError={handleMediaError}
          aria-label="Demo Class Video"
        >
          <source src={videoPoster} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Courses Grid Section */}
      <div className="w-full max-w-6xl my-14 p-6 md:p-10 bg-white rounded-2xl shadow-2xl border border-blue-100">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-8 leading-tight">
          <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">Explore</span> Our Popular Courses
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {courses.map((course) => (
            <NavLink
              to={course.link}
              key={course.id}
              className="bg-gradient-to-br from-blue-50 via-white to-green-50 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:scale-105 transition duration-300 ease-in-out flex flex-col border border-gray-100"
              aria-label={`Learn more about ${course.title}`}
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-44 object-cover rounded-t-xl border-b border-gray-100"
                onError={handleImageError}
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 text-base flex-grow mb-4">
                  {course.description}
                </p>
                <span className="mt-auto text-blue-600 font-semibold hover:underline">
                  View Course &rarr;
                </span>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
      {/* ...existing code... */}
    </div>
  );
};
export default Courses;
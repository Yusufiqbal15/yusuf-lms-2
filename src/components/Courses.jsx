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
      subject: "Spoken English Mastery",
      description: "Live demo class to improve fluency, pronunciation, and confidence in English.",
      teacher: "Ms. Johnson",
      time: "10:00 AM",
      color: "from-green-400 to-green-600",
      icon: null,
    },
    {
      id: 2,
      subject: "English Grammar Essentials",
      description: "Step-by-step grammar modules and practical exercises.",
      teacher: "Mr. Smith",
      time: "2:00 PM",
      color: "from-indigo-400 to-indigo-600",
      icon: null,
    },
    {
      id: 3,
      subject: "IELTS Preparation",
      description: "Mock tests, tips, and personalized feedback for international English exams.",
      teacher: "Ms. Patel",
      time: "4:00 PM",
      color: "from-blue-400 to-blue-600",
      icon: null,
    },
  ];

  const liveClasses = [
    {
      id: 1,
      subject: "Business English Communication",
      description: "Live demo class for professional communication and presentation skills.",
      teacher: "Mr. Brown",
      time: "11:00 AM",
      color: "from-red-400 to-red-600",
      icon: null,
    },
    {
      id: 2,
      subject: "English for Kids - Fun Class",
      description: "Engaging activities and games to build strong English foundations for children.",
      teacher: "Ms. Green",
      time: "3:00 PM",
      color: "from-orange-400 to-orange-600",
      icon: null,
    },
    {
      id: 3,
      subject: "Advanced English Literature",
      description: "Explore classic and modern literature, improve reading comprehension.",
      teacher: "Dr. White",
      time: "5:00 PM",
      color: "from-teal-400 to-teal-600",
      icon: null,
    },
  ];

  // State for course data - an array of course objects
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "Spoken English Mastery",
      description: "Interactive live sessions to improve fluency, pronunciation, and confidence in English.",
      image: "/se.jpg",
      link: "#course-spoken-english",
    },
    {
      id: 2,
      title: "English Grammar Essentials",
      description: "Step-by-step grammar modules and practical exercises.",
      image: "/eg.jpg",
      link: "#course-grammar",
    },
    {
      id: 3,
      title: "IELTS Preparation",
      description: "Mock tests, tips, and personalized feedback for international English exams.",
      image: "/iel.jpg",
      link: "#course-ielts",
    },
    {
      id: 4,
      title: "Business English Communication",
      description: "Professional communication, email writing, and presentation skills for workplace success.",
      image: "/be.jpg",
      link: "#course-business-english",
    },
    {
      id: 5,
      title: "English for Kids",
      description: "Fun and engaging classes for children to build strong English foundations.",
      image: "/ek.jpg",
      link: "#course-kids",
    },
    {
      id: 6,
      title: "Advanced English Literature",
      description: "Explore classic and modern literature, improve reading comprehension, and develop critical thinking skills.",
      image: "/se.jpg",
      link: "#course-literature",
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
            onClick={isLive ? () => { window.scrollTo({ top: 0, behavior: 'instant' }); navigate('/live-class'); } : undefined}
            aria-label={isLive ? "Join Live Class" : "Book Demo"}
          >
            {isLive ? "Join English Live Class" : "Book English Demo"}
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
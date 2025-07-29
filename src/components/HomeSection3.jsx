// Use public folder path for image
const pexel3 = "/homeSec1/pixel3.jpg";
const data =
  "Our Cloud-based LMS is designed to promote e-learning and to enhance productivity and efficiency of corporate training. Its simple interface allows you to seamlessly create, manage, deliver and track online courses. Equipped with a wide range of features and integration abilities — all at an affordable price — it's one of the best LMS platforms available.";
import { useState } from "react";
// ...existing code...
const HomeSection3 = () => {
  const [showExtra, setShowExtra] = useState(false);
  return (
    <section className="w-full bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-16 px-4 md:px-16 lg:px-24 shadow-2xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left: Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            <span className="bg-gradient-to-r from-indigo-600 to-blue-400 bg-clip-text text-transparent">Available as a Cloud LMS</span>
            <br />
            and Self-Hosted LMS
          </h2>

          <p className="text-lg md:text-xl text-indigo-700 font-semibold mb-6">{data}</p>

          <button
            className="mt-2 px-6 py-2 bg-gradient-to-r from-indigo-500 to-blue-400 text-white font-bold text-lg rounded-full shadow hover:from-indigo-600 hover:to-blue-500 transition flex items-center gap-2 mx-auto md:mx-0"
            onClick={() => setShowExtra((prev) => !prev)}
          >
            Know more
            <svg className={`w-5 h-5 transform transition-transform ${showExtra ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>

          {showExtra && (
            <div className="mt-8 p-6 bg-indigo-50 rounded-2xl shadow-xl border border-indigo-100 text-gray-800">
              <h3 className="text-xl font-bold text-indigo-700 mb-3">Cloud LMS Advantages</h3>
              <ul className="list-disc pl-6 space-y-2 text-base">
                <li>Access courses and resources from anywhere, anytime</li>
                <li>Automatic updates and maintenance—no IT headaches</li>
                <li>Scalable for organizations of any size</li>
                <li>Secure data storage and backup</li>
                <li>Integration with popular tools (Zoom, Teams, Google Workspace)</li>
                <li>99.9% uptime and fast global performance</li>
                <li>Dedicated support and onboarding for your team</li>
              </ul>
            </div>
          )}
        </div>

        {/* Right: Image Placeholder */}
        <div className="w-full md:w-1/2 flex justify-center">
          
            <img src="cl.jpg" alt="cloud" className="w-full rounded-2xl shadow-xl border border-indigo-100 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-transparent to-blue-400/10 rounded-2xl pointer-events-none" />
          
        </div>
      </div>
    </section>
  );
};

export default HomeSection3;
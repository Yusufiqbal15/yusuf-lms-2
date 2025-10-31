

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100">
      {/* Hero Section */}
      <section className="py-8 px-2 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 sm:p-8 lg:p-12 text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-green-800 mb-6 drop-shadow-lg">
              About <span className="text-blue-600">Younus LMS</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-green-300 to-blue-200 mx-auto rounded-full mb-6 opacity-60"></div>
            <p className="text-lg sm:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Empowering learners worldwide with cutting-edge educational technology, 
              personalized learning experiences, and industry-relevant skills.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-8 px-2 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center mb-6">
                <div className="p-3 bg-green-500 rounded-lg mr-0 sm:mr-4 mb-4 sm:mb-0">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-green-800">Our Mission</h2>
              </div>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                To democratize quality education by providing accessible, affordable, and 
                innovative learning solutions that bridge the gap between academic knowledge 
                and industry requirements, empowering individuals to achieve their career goals.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center mb-6">
                <div className="p-3 bg-blue-500 rounded-lg mr-0 sm:mr-4 mb-4 sm:mb-0">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-blue-800">Our Vision</h2>
              </div>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                To become the leading global platform for skill-based learning, fostering 
                a community where learners, educators, and industry professionals collaborate 
                to create the workforce of tomorrow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-8 px-2 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 sm:p-8 lg:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-4 drop-shadow-lg">Our Story</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-green-300 to-blue-200 mx-auto rounded-full opacity-60"></div>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="space-y-6">
                <div className="bg-green-50 p-4 sm:p-6 rounded-xl shadow border border-green-200">
                  <h3 className="text-lg sm:text-xl font-semibold text-green-700 mb-3">Founded with Purpose</h3>
                  <p className="text-gray-700 text-sm sm:text-base">
                    Younus LMS was born from the vision of making quality education accessible to everyone, 
                    regardless of their geographical location or economic background.
                  </p>
                </div>
                
                <div className="bg-blue-50 p-4 sm:p-6 rounded-xl shadow border border-blue-200">
                  <h3 className="text-lg sm:text-xl font-semibold text-blue-700 mb-3">Technology-Driven Learning</h3>
                  <p className="text-gray-700 text-sm sm:text-base">
                    We leverage the latest technologies including AI, machine learning, and adaptive 
                    learning algorithms to provide personalized learning experiences.
                  </p>
                </div>
                
                <div className="bg-purple-50 p-4 sm:p-6 rounded-xl shadow border border-purple-200">
                  <h3 className="text-lg sm:text-xl font-semibold text-purple-700 mb-3">Community First</h3>
                  <p className="text-gray-700 text-sm sm:text-base">
                    Our platform fosters a collaborative learning environment where students and 
                    instructors work together to achieve educational excellence.
                  </p>
                </div>
              </div>
              
              <div className="lg:text-center">
                <div className="bg-gradient-to-br from-green-500 to-blue-600 p-6 sm:p-8 rounded-2xl text-white shadow-lg">
                  <div className="grid grid-cols-2 gap-4 sm:gap-6 text-center">
                    <div>
                      <div className="text-3xl sm:text-4xl font-bold mb-2">10K+</div>
                      <div className="text-green-100 text-sm sm:text-base">Active Students</div>
                    </div>
                    <div>
                      <div className="text-3xl sm:text-4xl font-bold mb-2">500+</div>
                      <div className="text-green-100 text-sm sm:text-base">Expert Instructors</div>
                    </div>
                    <div>
                      <div className="text-3xl sm:text-4xl font-bold mb-2">200+</div>
                      <div className="text-green-100 text-sm sm:text-base">Courses Available</div>
                    </div>
                    <div>
                      <div className="text-3xl sm:text-4xl font-bold mb-2">95%</div>
                      <div className="text-green-100 text-sm sm:text-base">Student Satisfaction</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-8 px-2 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 sm:p-8 lg:p-12">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-4 drop-shadow-lg">Our Core Values</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-green-300 to-blue-200 mx-auto rounded-full opacity-60"></div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div className="text-center p-4 sm:p-6 bg-red-50 rounded-xl shadow border border-red-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Excellence</h3>
                <p className="text-gray-700 text-xs sm:text-sm">
                  We strive for excellence in everything we do, from course content to student support.
                </p>
              </div>

              <div className="text-center p-4 sm:p-6 bg-blue-50 rounded-xl shadow border border-blue-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Innovation</h3>
                <p className="text-gray-700 text-xs sm:text-sm">
                  We continuously innovate to provide cutting-edge learning technologies and methodologies.
                </p>
              </div>

              <div className="text-center p-4 sm:p-6 bg-green-50 rounded-xl shadow border border-green-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Integrity</h3>
                <p className="text-gray-700 text-xs sm:text-sm">
                  We maintain the highest standards of integrity and transparency in all our interactions.
                </p>
              </div>

              <div className="text-center p-4 sm:p-6 bg-purple-50 rounded-xl shadow border border-purple-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Growth</h3>
                <p className="text-gray-700 text-xs sm:text-sm">
                  We believe in continuous growth and improvement for our students, instructors, and platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-8 px-2 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 sm:p-8 lg:p-12">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-4 drop-shadow-lg">Leadership Team</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-green-300 to-blue-200 mx-auto rounded-full opacity-60 mb-6"></div>
              <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto">
                Meet the visionary leaders who are driving innovation in education technology
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              <div className="text-center bg-green-50 p-6 sm:p-8 rounded-xl shadow border border-green-200 hover:shadow-lg transition-shadow">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-green-500 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl sm:text-4xl font-bold text-white">YA</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">Younus Ahmed</h3>
                <p className="text-green-600 font-medium mb-4">Founder & CEO</p>
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                  Visionary leader with 15+ years in education technology, passionate about making quality education accessible globally.
                </p>
              </div>

              <div className="text-center bg-blue-50 p-6 sm:p-8 rounded-xl shadow border border-blue-200 hover:shadow-lg transition-shadow">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl sm:text-4xl font-bold text-white">SK</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">Sarah Khan</h3>
                <p className="text-blue-600 font-medium mb-4">Chief Technology Officer</p>
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                  Tech innovator specializing in AI and machine learning applications for personalized learning experiences.
                </p>
              </div>

              <div className="text-center bg-purple-50 p-6 sm:p-8 rounded-xl shadow border border-purple-200 hover:shadow-lg transition-shadow sm:col-span-2 lg:col-span-1">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl sm:text-4xl font-bold text-white">RP</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">Raj Patel</h3>
                <p className="text-purple-600 font-medium mb-4">Head of Education</p>
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                  Former university professor with expertise in curriculum development and modern pedagogical approaches.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-8 px-2 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl shadow-lg p-6 sm:p-8 lg:p-12 text-white text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 drop-shadow-lg">Ready to Start Your Learning Journey?</h2>
            <p className="text-lg sm:text-xl mb-8 text-green-100">
              Join thousands of students who are already transforming their careers with Younus LMS
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-600 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors shadow">
                Explore Courses
              </button>
              <button className="border-2 border-white text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;

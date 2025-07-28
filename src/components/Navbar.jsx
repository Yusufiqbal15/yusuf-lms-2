import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";
import { NavLink, useNavigate } from "react-router";
const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const navigate = useNavigate();
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (isMobileMenuOpen) {
      setOpenDropdown(null);
    }
  };

  const toggleDropdown = (dropdownName) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  const navItems = [
    {
      name: "Courses",
      dropdown: [
        { key: "fullCourse", title: "Browse Courses",link:"/browse" },
        { key: "myCourse", title: "My Courses",link:"/mycourse" },
        { key: "createCourse", title: "Create Courses",link:"/createcourse" },
        { key: "courseCategory", title: "Course Category",link:"/category" },
      ],
    },
    {
      name: "Classes",
      dropdown: [
        { key: "schedule", title: "Schedule",link:"/schedule" },
        { key: "recording", title: "Recorded Classes" ,link:"/recording" },
        { key: "liveClass", title: "Live Classes", link:"/live" },
      ],
    },
    {
      name: "Quizzez",
      dropdown: [
        { key: "takeQuiz", title: "Take Quiz",link:"/take" },
        //  { key: "quizResult", title: "Quiz Result",link:"/result" },
        { key: "quizlist", title: "Quiz List",link:"/list" },
       
        { key: "createQuiz", title: "Create Quiz",link:"/create" },
      ],
    },
    {
      name: "Assignment",
      dropdown: [
        { key: "submitAssignment", title: "Submit Assignment",link:"/Submit-Assign" },
        { key: "grades", title: "View Grades",link:"/grades" },
        { key: "createAssignment", title: "Create Assignment" ,link:"/create-assignment" },
        { key: "assignmentkist", title: "Assignment List" ,link:"/assignment-list" },
      ],
    },
    {
      name: "Certificates",
      dropdown: [
        { key: "my_certificate", title: "My Certificates",link:"/my-certificate" },
        { key: "verify_certificate", title: "Verify Certificates",link:"/certificate" },
      ],
    },
    {
      name: "Dashboard",
      dropdown: [
        { key: "std_dashboard", title: "Student Dashboard",link:"/students" },
        { key: "ins_dashboard", title: "Instructor Dashboard",link:"/instructor" },
        { key: "admin", title: "Admin Panel",link:"/admin" },
      ],
    },
  ];

  return (
    <nav className="bg-gray-800 p-4 sticky top-0 z-50 w-full box-border">
      <div className="max-w-full mx-auto flex justify-between items-center px-4 w-full box-border">
        {/* Logo Section */}
        <div className="flex items-center flex-shrink-0">
          <div className="flex items-center hover:cursor-pointer" onClick={() => navigate("/")}>
            <img src="/logo2.png" alt="Logo" className="w-[160px] h-auto" />
          </div>
        </div>

        {/* Hamburger Button */}
        <button
          className={`p-2 lg:hidden transition-transform duration-300 ${
            isMobileMenuOpen ? "scale-110" : ""
          }`}
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <IoMdClose className="w-7 h-7 text-white transition-transform duration-300 rotate-90" />
          ) : (
            <GiHamburgerMenu className="w-7 h-7 text-white transition-transform duration-300" />
          )}
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <div
              key={item.name}
              className="relative"
              onMouseEnter={() => setOpenDropdown(item.name)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              {item.dropdown ? (
               <button className="text-white text-base flex items-center py-2 px-3 hover:text-blue-500  focus:outline-none transition-colors duration-300">
                  {item.name}
                  <svg
                    className={`w-4 h-4 ml-2 transition-transform duration-300 ${
                      openDropdown === item.name ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M7 10l5 5 5-5H7z" />
                  </svg>
                </button>
                
              ) : (
                <NavLink
                  href="#"
                  className="text-white text-base py-2 px-4 hover:text-blue-500 focus:text-blue-500 focus:outline-none transition-colors duration-300 "
                >
                  {item.name}
                </NavLink>
              )}
              {item.dropdown && (
                <div
                  className={`absolute top-full ${item.name === 'Dashboard' ? 'right-0 left-auto' : 'left-0'} bg-gray-700 min-w-[157px] z-50 rounded-md shadow-lg py-2 transition-all duration-300 whitespace-nowrap ${
                    openDropdown === item.name ? "block" : "hidden"
                  }`}
                >
                  {item.dropdown.map((subItem, ind) => (
                    <NavLink
                      key={ind}
                      to={subItem.link ? subItem.link : `/${subItem.key}`}
                      className="block text-white px-3 py-2 hover:bg-gray-600 focus:bg-gray-600 focus:outline-none transition-colors duration-200 whitespace-nowrap"
                    >
                      {subItem.title}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Navigation Links */}

        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-gray-800 p-6 z-50 w-full box-border transition-all duration-300 ${
            isMobileMenuOpen
              ? "translate-y-0 opacity-100"
              : "opacity-0 scale-y-0 pointer-events-none"
          }`}
        >
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <div key={item.name}>
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className="text-white text-lg flex justify-between items-center w-full py-3 px-4 hover:text-blue-500 focus:text-blue-500 focus:outline-none transition-colors duration-300"
                      aria-expanded={openDropdown === item.name}
                    >
                      {item.name}
                      <svg
                        className={`w-4 h-4 transition-transform duration-300 ${
                          openDropdown === item.name ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M7 10l5 5 5-5H7z" />
                      </svg>
                    </button>
                    <div
                      className={`bg-gray-700 py-2 pl-6 whitespace-nowrap ${
                        openDropdown === item.name ? "block" : "hidden"
                      }`}
                    >
                      {item.dropdown.map((subItem) => (
                        <NavLink
                          key={subItem.key}
                          to={subItem.link ? subItem.link : `/${subItem.key}`}
                          className="block text-white px-6 py-3 hover:bg-gray-600 focus:bg-gray-600 focus:outline-none transition-colors duration-200 whitespace-nowrap"
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            setOpenDropdown(null);
                          }}
                        >
                          {subItem.title}
                        </NavLink>
                      ))}
                    </div>
                  </>
                ) : (
                  <NavLink className="text-white text-lg block py-3 px-4 hover:text-blue-500 focus:text-blue-500 focus:outline-none transition-colors duration-300">
                    {item.name}
                  </NavLink>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
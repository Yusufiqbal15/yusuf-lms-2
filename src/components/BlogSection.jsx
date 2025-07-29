import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const blogs = [
  {
    title: "Induction Training: The Smart Approach",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    more: "Induction training helps new employees quickly adapt to the company culture, understand their roles, and become productive members of the team. It covers company policies, job expectations, and essential skills for success."
  },
  {
    title: "Understanding Different Types of Assessment",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop",
    more: "Assessments can be formative or summative, and may include quizzes, assignments, peer reviews, and practical demonstrations. Each type serves a unique purpose in measuring learning outcomes and guiding improvement."
  },
  {
    title: "Workplace Etiquette: Principles for Professionals",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=300&fit=crop",
    more: "Professional etiquette includes punctuality, respectful communication, appropriate dress, and teamwork. Adhering to these principles fosters a positive work environment and enhances career growth."
  },
  {
    title: "Make effective Leadership in Teams",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop",
    more: "Effective leadership involves motivating team members, setting clear goals, providing feedback, and resolving conflicts. Good leaders inspire trust and drive team success."
  },
  {
    title: "Time Management Tips for Employees",
    image:
      "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=400&h=300&fit=crop",
    more: "Time management strategies include prioritizing tasks, setting deadlines, minimizing distractions, and using productivity tools. These tips help employees achieve more in less time."
  },
];

const BlogSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [cardsToShow, setCardsToShow] = useState(2);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const updateCardsToShow = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setCardsToShow(1);
      } else {
        setCardsToShow(2);
      }
      setCurrentIndex(0); // Reset to first slide when screen size changes
    };

    updateCardsToShow();
    window.addEventListener("resize", updateCardsToShow);
    return () => window.removeEventListener("resize", updateCardsToShow);
  }, []);

  const maxIndex = Math.max(0, blogs.length - cardsToShow);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  // Touch events
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
  };

  const handleTouchEnd = (e) => {
    if (!isDragging) return;
    setIsDragging(false);

    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0 && currentIndex < maxIndex) {
        handleNext();
      } else if (diff < 0 && currentIndex > 0) {
        handlePrev();
      }
    }
  };

  // Get visible blogs based on current index and cards to show
  const getVisibleBlogs = () => {
    return blogs.slice(currentIndex, currentIndex + cardsToShow);
  };

  return (
    <section className="bg-gradient-to-br from-emerald-50 via-white to-emerald-200 py-16 px-0 mb-4 shadow-2xl w-full">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-12 leading-tight">
        <span className="bg-gradient-to-r from-emerald-500 to-blue-400 bg-clip-text text-transparent">Blogs</span>
      </h2>

      <div className="relative w-full">
        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-xl transition-all duration-300 border border-emerald-200 ${
            currentIndex === 0
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-emerald-100 hover:scale-110 hover:shadow-emerald-300"
          }`}
        >
          <ChevronLeft size={24} className="text-emerald-600" />
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex >= maxIndex}
          className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-xl transition-all duration-300 border border-emerald-200 ${
            currentIndex >= maxIndex
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-emerald-100 hover:scale-110 hover:shadow-emerald-300"
          }`}
        >
          <ChevronRight size={24} className="text-emerald-600" />
        </button>

        {/* Cards Container */}
        <div className="px-0">
          <div
            ref={containerRef}
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className={`flex ${
                cardsToShow === 1 ? "justify-center" : "justify-center gap-8"
              }`}
            >
              {getVisibleBlogs().map((blog, index) => {
                const globalIndex = currentIndex + index;
                return (
                  <div
                    key={globalIndex}
                    className={`flex-shrink-0 ${
                      cardsToShow === 1 ? "w-full max-w-sm" : "w-80"
                    }`}
                  >
                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-emerald-400 group h-full hover:cursor-pointer border border-emerald-100">
                      <div className="relative overflow-hidden rounded-t-3xl">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105 rounded-t-3xl border-b border-emerald-100"
                          draggable={false}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-emerald-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-3xl" />
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-emerald-600 transition-colors duration-300">
                          {blog.title}
                        </h3>
                        <div className="flex items-center justify-between">
                          <button
                            className="text-sm font-semibold text-emerald-600 hover:text-blue-500 focus:outline-none px-3 py-1 rounded-full bg-emerald-50 hover:bg-blue-50 transition"
                            onClick={() => setExpandedIndex(expandedIndex === globalIndex ? null : globalIndex)}
                          >
                            {expandedIndex === globalIndex ? "Hide" : "Read more"}
                          </button>
                          {/* <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center group-hover:bg-emerald-500 transition-colors duration-300">
                            <ChevronRight
                              size={16}
                              className="text-emerald-600 group-hover:text-white transition-colors duration-300"
                            />
                          </div> */}
                        </div>
                        {expandedIndex === globalIndex && (
                          <div className="mt-4 p-4 bg-emerald-50 rounded-xl shadow text-gray-800 border border-emerald-100">
                            {blog.more}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 border border-emerald-300 ${
                index === currentIndex
                  ? "bg-emerald-500 w-12"
                  : "bg-emerald-200 hover:bg-emerald-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
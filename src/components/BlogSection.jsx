import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const blogs = [
  {
    title: "Induction Training: The Smart Approach",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
  },
  {
    title: "Understanding Different Types of Assessment",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop",
  },
  {
    title: "Workplace Etiquette: Principles for Professionals",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=300&fit=crop",
  },
  {
    title: "Make effective Leadership in Teams",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop",
  },
  {
    title: "Time Management Tips for Employees",
    image:
      "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=400&h=300&fit=crop",
  },
];

const BlogSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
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
    <section className="bg-gradient-to-br from-emerald-400 to-emerald-700 py-10 px-4 md:px-20 mx-5 md:mx-10 mb-4 rounded-3xl shadow-lg">
      <h2 className="text-3xl font-bold text-center text-white mb-10">BLOGS</h2>

      <div className="relative max-w-4xl mx-auto">
        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg transition-all duration-300 ${
            currentIndex === 0
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-white hover:scale-110 hover:shadow-xl"
          }`}
        >
          <ChevronLeft size={24} className="text-gray-700" />
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex >= maxIndex}
          className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg transition-all duration-300 ${
            currentIndex >= maxIndex
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-white hover:scale-110 hover:shadow-xl"
          }`}
        >
          <ChevronRight size={24} className="text-gray-700" />
        </button>

        {/* Cards Container */}
        <div className="px-12">
          <div
            ref={containerRef}
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className={`flex ${
                cardsToShow === 1 ? "justify-center" : "justify-center gap-6"
              }`}
            >
              {getVisibleBlogs().map((blog, index) => (
                <div
                  key={currentIndex + index}
                  className={`flex-shrink-0 ${
                    cardsToShow === 1 ? "w-full max-w-sm" : "w-80"
                  }`}
                >
                  <div className="bg-white rounded-3xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl  group h-full hover:cursor-pointer">
                    <div className="relative overflow-hidden rounded-t-3xl">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-emerald-600 transition-colors duration-300">
                        {blog.title}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Read more</span>
                        <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center group-hover:bg-emerald-500 transition-colors duration-300">
                          <ChevronRight
                            size={16}
                            className="text-emerald-600 group-hover:text-white transition-colors duration-300"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-white w-12"
                  : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const blogs = [
  {
    title: "How to Speak English Fluently",
    author: "Ms. Johnson",
    date: "July 2025",
    image: "/se.jpg",
    more: "Discover proven tips and daily exercises to boost your spoken English. Learn how to practice with native speakers, use technology, and overcome common mistakes for confident communication.",
  },
  {
    title: "Mastering English Grammar: Top Rules",
    author: "Mr. Smith",
    date: "July 2025",
    image: "/ek.jpg",
    more: "Explore essential grammar rules every learner should know. From tenses to punctuation, this guide helps you write and speak correctly in any situation.",
  },
  {
    title: "IELTS Success: Strategies for High Scores",
    author: "Ms. Patel",
    date: "July 2025",
    image: "/iel.jpg",
    more: "Get expert advice on preparing for IELTS. Learn about time management, common question types, and how to avoid typical exam pitfalls.",
  },
  {
    title: "Business English: Communicate Professionally",
    author: "Mr. Brown",
    date: "July 2025",
    image: "/eg.jpg",
    more: "Improve your business English for meetings, emails, and presentations. Tips for clear, polite, and effective workplace communication.",
  },
  {
    title: "Fun English Activities for Kids",
    author: "Ms. Green",
    date: "July 2025",
    image: "/se.jpg",
    more: "Engage children with games, stories, and creative exercises that make learning English enjoyable and effective.",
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
    <section className="bg-gradient-to-br from-blue-50 via-white to-green-100 py-16 px-0 mb-4 shadow-2xl w-full">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-12 leading-tight">
        <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">English Learning Blog</span>
      </h2>

      <div className="relative w-full">
        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-xl transition-all duration-300 border border-blue-200 ${
            currentIndex === 0
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-blue-100 hover:scale-110 hover:shadow-blue-300"
          }`}
        >
          <ChevronLeft size={24} className="text-green-600" />
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex >= maxIndex}
          className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-xl transition-all duration-300 border border-blue-200 ${
            currentIndex >= maxIndex
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-blue-100 hover:scale-110 hover:shadow-blue-300"
          }`}
        >
          <ChevronRight size={24} className="text-green-600" />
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
                cardsToShow === 1 ? "justify-center" : "justify-center gap-10"
              }`}
            >
              {getVisibleBlogs().map((blog, index) => {
                const globalIndex = currentIndex + index;
                return (
                  <div
                    key={globalIndex}
                    className={`flex-shrink-0 ${
                      cardsToShow === 1 ? "w-full max-w-sm" : "w-96"
                    }`}
                  >
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-green-400 group h-full hover:cursor-pointer border border-blue-100">
                      <div className="relative overflow-hidden rounded-t-3xl">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-105 rounded-t-3xl border-b border-blue-100"
                          draggable={false}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-green-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-3xl" />
                      </div>

                      <div className="p-7">
                        <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-green-700 transition-colors duration-300">
                          {blog.title}
                        </h3>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-500 font-medium">{blog.author}</span>
                          <span className="text-xs text-gray-400 font-semibold">{blog.date}</span>
                        </div>
                        <button
                          className="text-sm font-semibold text-green-700 hover:text-blue-500 focus:outline-none px-3 py-1 rounded-full bg-green-50 hover:bg-blue-50 transition"
                          onClick={() => setExpandedIndex(expandedIndex === globalIndex ? null : globalIndex)}
                        >
                          {expandedIndex === globalIndex ? "Hide" : "Read more"}
                        </button>
                        {expandedIndex === globalIndex && (
                          <div className="mt-4 p-4 bg-green-50 rounded-xl shadow text-gray-800 border border-blue-100">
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
              className={`w-3 h-3 rounded-full transition-all duration-300 border border-green-300 ${
                index === currentIndex
                  ? "bg-green-500 w-12"
                  : "bg-green-200 hover:bg-green-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
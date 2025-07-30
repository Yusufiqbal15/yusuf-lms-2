// Floating WhatsApp & Call Button
const FloatingContactButtons = ({ phone = "919999999999" }) => {
  const whatsappUrl = `https://wa.me/${phone}`;
  const callUrl = `tel:${phone}`;
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 items-end">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 bg-green-500 hover:bg-green-600 rounded-full shadow-lg flex items-center justify-center transition-all duration-200"
        title="Chat on WhatsApp"
      >
        <img src="https://img.icons8.com/color/48/000000/whatsapp--v1.png" alt="WhatsApp" style={{ width: 35, height: 35 }} />
      </a>
      <a
        href={callUrl}
        className="w-10 h-10 bg-blue-500 hover:bg-blue-600 rounded-full shadow-lg flex items-center justify-center transition-all duration-200"
        title="Call Now"
      >
        <img src="https://cdn-icons-png.flaticon.com/512/724/724664.png" alt="Call" style={{ width: 35, height: 35 }} />
      </a>
    </div>
  );
};
import { useEffect, useState } from "react";

// Images are now loaded from the public folder
const heroPics = [
 
  "/h2.jpg",
  "/h3.jpg",
  "/h4.jpg",
  "/h5.jpg"
];
const pic1 = "/wipro.jpg";
const pic2 = "/tata.jpg";
const pic3 = "/mpl.jpg";
const pic4 = "/sharekhan.jpg";
const pic5 = "/mahindra.jpg";
const pic6 = "/gaar.jpg";
const pic7 = "/battery.jpg";

const photos = [pic1, pic2, pic3, pic4, pic5, pic6, pic7];
const duplicatedPhotos = [...photos, ...photos]; // For seamless loop
const HomeSection1 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroPics.length);
    }, 1000); // Faster slide: 2 seconds
    return () => clearInterval(interval);
  }, []);

  // Trusted By carousel animation state
  const [scrollX, setScrollX] = useState(0);
  const scrollSpeed = 1.2; // px per frame
  const logoWidth = 120; // px, approximate width of each logo
  const totalLogos = duplicatedPhotos.length;
  const carouselWidth = totalLogos * logoWidth;

  useEffect(() => {
    let frameId;
    const animate = () => {
      setScrollX((prev) => {
        // Reset scroll when fully shifted
        if (prev <= -carouselWidth / 2) return 0;
        return prev - scrollSpeed;
      });
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [carouselWidth]);

  return (
    <>
      <div className="flex flex-col gap-8 sm:gap-12 w-full px-0">
        {/* Main Hero Image with Gradient Overlay & Auto Slider */}
      <div className="relative w-full flex justify-center items-center overflow-hidden shadow-2xl max-h-[70vh] px-0">
        <img
          src={heroPics[currentIndex]}
          alt={`slide-${currentIndex}`}
          className="w-full object-cover max-h-[70vh] transition-all duration-1000 ease-in-out shadow-lg"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-transparent to-green-400/30 pointer-events-none" />
      </div>

        {/* Headline with Highlight */}
        <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-2">
          Master English, <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">unlock your future</span> — with English Class Pvt Ltd.
        </h1>
        <p className="text-center text-lg sm:text-xl text-gray-600 font-medium mb-2">Join expert-led English courses: Spoken English, Grammar, IELTS, Business English, and more. Achieve fluency and confidence for every goal.</p>

        {/* Trusted By Carousel - Animated Right to Left */}
        <div className="w-full mt-8 relative py-6 bg-gradient-to-r from-blue-50 via-white to-green-50  overflow-hidden px-0">
          <div className="absolute left-6 top-2 text-gray-500 font-semibold text-base z-10 bg-white px-3 py-1 rounded-full shadow ">Trusted by</div>
          <div
            className="flex items-center gap-8 pt-8 "
            style={{
              width: `${carouselWidth}px`,
              transform: `translateX(${scrollX}px)`,
              transition: "none"
            }}
          >
            {duplicatedPhotos.map((photo, index) => (
            <div key={index} className="flex items-center justify-center" style={{ minWidth: `${logoWidth}px` }}>
              <img
                src={photo}
                alt={`Company ${index + 1}`}
                className="h-20 object-contain shadow-md bg-white border border-gray-100"
                loading="lazy"
              />
            </div>
            ))}
          </div>
        </div>
      </div>
      <FloatingContactButtons phone="919999999999" />
    </>
  );
};
export default HomeSection1;
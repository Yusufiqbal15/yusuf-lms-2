import React from "react";
import HomeSection1 from "./HomeSection1";
import HomeSection2 from "./HomeSection2";
import HomeSection3 from "./HomeSection3";
import Features from "./Features";
import BlogSection from "./BlogSection";

import Courses from "./Courses";
import ContactUs from "./ContactUs";

const Home = () => {
  return (
    <div>
      <HomeSection1 />
      <Courses />
      <HomeSection2 />
      <HomeSection3 />
      <Features />
      <BlogSection />
      <ContactUs/>
      
    </div>
  );
};

export default Home;
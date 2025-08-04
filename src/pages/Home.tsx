import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../sections/HeroSection";
import AboutSection from "../sections/AboutSection";
import FeaturesSection from "../sections/FeaturesSection";
import NewInStoreSection from "../sections/NewInStoreSection";
import TestimonialSlider from "../sections/TestimonialSlider";
import StatsSection from "../sections/StatsSection";
import ProductSlider from "../sections/ProductSlider";
import GetDiscountSection from "../sections/GetDiscountSection";
import Footer from "../sections/Footer";


const Home = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <FeaturesSection />
      <NewInStoreSection />
      <TestimonialSlider />
      <ProductSlider/>
      <GetDiscountSection/>
      <Footer/>
     
    </>
  );
};

export default Home;

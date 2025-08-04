import React from 'react';
import Button from '../components/Button';

const HeroSection = () => {
  return (
    <section className="relative w-full h-[90vh] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt="Slide 1"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center px-4 z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Creative Home Furniture</h1>
        <p className="text-lg md:text-xl max-w-2xl">
          Modern, elegant, and minimalistic designs just for you.
        </p>
        <Button className="mt-6 text-lg font-semibold">Shop Now</Button>
      </div>
    </section>
  );
};

export default HeroSection;

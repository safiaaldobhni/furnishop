import React from "react";

const FeaturesSection = () => {
  return (
    <section className="py-12 px-4 md:px-12" id="Features">
      <div className="grid md:grid-cols-2 items-center gap-8">
        <div>
          <h2 className="text-2xl md:text-3xl text-black font-bold mb-4">
            The Best Furniture
            <br />
            Manufacture For Your Castle
          </h2>
          <p className="text-gray-600 mb-6">
            We create your home more aesthetic with our best furniture, let's
            make your home comfortable
          </p>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1200&q=60"
            alt="Sofa"
            className="rounded-lg shadow-md w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

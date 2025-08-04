import React from "react";
import ListItem from "../components/ListItem";

const AboutSection = () => {
  return (
    <section className="py-12 px-4 md:px-12" id="About">
      <div className="grid md:grid-cols-2 items-center gap-8">
        <div>
          <img
            src="https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1200&q=60"
            alt="Sofa"
            className="rounded-lg shadow-md w-full h-auto"
          />
        </div>

        <div>
          <h2 className="text-2xl md:text-3xl text-black font-bold mb-4">
            We Create Your Home
            <br />
            More Aesthetic
          </h2>
          <p className="text-gray-600 mb-6">
            Furniture power is a software as services for multipurpose business
            management system.
          </p>

          <ul>
            <ListItem
              title="Valuation Services"
              description="Sometimes features require a short description."
            />
            <ListItem
              title="Development"
              description="Building the spaces of your dreams with expert craftsmanship."
            />
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import React from "react";
import Card from "../components/Card";

const products = [
  {
    id: 1,
    imageSrc: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=60",
    title: "Chair",
  },
  {
    id: 2,
    imageSrc: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
    title: "Bed",
  },
  {
    id: 3,
    imageSrc: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=60",
    title: "Cupboard",
  },
  {
    id: 4,
    imageSrc: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=60",
    title: "Light",
  },
];

const NewInStoreSection = () => {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-5 gap-6 items-start">
        <div className="md:col-span-1">
          <h2 className="text-xl text-gray-600 font-bold mb-2">New In<br />Store Now</h2>
          <p className="text-sm text-gray-600 mb-4">
            Get the latest items immediately with promo prices
          </p>
          <a href="#" className="text-teal-600 text-sm font-semibold hover:underline">
            Check All →
          </a>
        </div>

        <div className="md:col-span-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {products.map(({ id, imageSrc, title }) => (
            <Card key={id} imageSrc={imageSrc} altText={title} title={title} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewInStoreSection;

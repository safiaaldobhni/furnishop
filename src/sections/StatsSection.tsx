import React from "react";

const stats = [
  { id: 1, number: "7", label: "Years Experience" },
  { id: 2, number: "2", label: "Countries" },
  { id: 3, number: "10k+", label: "Furniture Sold" },
  { id: 4, number: "260+", label: "Variants" },
];

const StatsSection: React.FC = () => {
  return (
    <section className="relative z-20 -mt-20 px-4">
      <div className="bg-teal-700 py-6 px-4 rounded-2xl max-w-4xl mx-auto shadow-lg text-white">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x md:divide-y-0 md:divide-x divide-white text-center">
          {stats.map(({ id, number, label }) => (
            <div key={id} className="px-4 py-4">
              <h3 className="text-2xl font-bold">{number}</h3>
              <p className="text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

// src/sections/ProductSlider.tsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Grid } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/grid";

import Card from "../components/Card";

const ProductSlider: React.FC = () => {
  const products = Array(9).fill({
    title: "Ceiling Light",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
    oldPrice: "$90.00",
    newPrice: "$75.00",
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-10">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          All Products
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          The products we provide are selected from the best with top quality.
        </p>
      </div>

      <Swiper
        modules={[Grid, Pagination, Navigation]}
        slidesPerView={2}
        grid={{ rows: 2, fill: "row" }}
        spaceBetween={20}
        pagination={{ clickable: true }}
        navigation={true}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
      >
        {products.map((product, index) => (
          <SwiperSlide key={index}>
            <Card
              imageSrc={product.image}
              altText={product.title}
              title={product.title}
              oldPrice={product.oldPrice}
              price={product.newPrice}
              onAddClick={() => console.log("Add", product.title)}
            />
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
};

export default ProductSlider;


import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";


const testimonials = [
  {
    id: 1,
    text: "They have a perfect touch for making something so professional, interesting and useful for a lot of people.",
    name: "Josh Smith",
    role: "Manager at The New York Times",
    avatar: "https://i.pravatar.cc/40?img=1",
  },
  {
    id: 2,
    text: "Great experience and professional service. Highly recommended!",
    name: "Sarah Lee",
    role: "Interior Designer",
    avatar: "https://i.pravatar.cc/40?img=2",
  },
  {
    id: 3,
    text: "Love the minimal design and excellent customer support.",
    name: "David Kim",
    role: "Startup Founder",
    avatar: "https://i.pravatar.cc/40?img=3",
  },
];

const TestimonialSlider = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* Image */}
        <div className="order-1 md:order-2">
          <img
            src="https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1200&q=60"
            alt="Sofa"
            className="rounded-lg shadow-md w-full h-auto"
          />
        </div>

        {/* Testimonials */}
        <div className="order-2 md:order-1 bg-white py-8 md:py-12 px-4 sm:px-6 rounded-lg shadow">
          <h2 className="text-2xl md:text-3xl text-black font-bold mb-6 text-center">
            What People Are Saying About Us
          </h2>

          <Swiper
            modules={[Pagination, Autoplay]}
            loop={true}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            spaceBetween={30}
            slidesPerView={1}
          >
            {testimonials.map(({ id, text, name, role, avatar }) => (
              <SwiperSlide key={id}>
                <blockquote className="text-gray-700 italic text-center max-w-lg mx-auto">
                  “{text}”
                </blockquote>
                <div className="mt-4 flex items-center justify-center space-x-4 rtl:space-x-reverse">
                  <img
                    src={avatar}
                    alt={`${name} avatar`}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="text-left rtl:text-right">
                    <p className="font-semibold text-gray-900">{name}</p>
                    <p className="text-sm text-gray-500">{role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;

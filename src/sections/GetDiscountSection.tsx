import React, { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";

const GetDiscountSection: React.FC = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // تحقق بسيط من صحة البريد
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
    } else {
      setError("");
      // يمكنك تنفيذ عملية الإرسال هنا
      console.log("Email submitted:", email);
    }
  };

  return (
    <section className="relative bg-gradient-to-r from-[#0d4b53] to-[#2c7e80] text-white py-16 overflow-hidden">
      {/* صورة خلفية */}
      <div className="absolute left-10 top-0 w-48 sm:w-64">
        <img src="/image/lamp.jpeg" alt="Lamp" className="w-full" />
      </div>

      {/* محتوى القسم */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Get more discount
          <br />
          <span className="font-light">Off your order</span>
        </h2>
        <p className="mb-6 text-white/80">Join our mailing list</p>

        {/* النموذج */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto"
        >
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            variant={error ? "error" : "primary"}
            errorMessage={error}
            
          />
          <Button type="submit" variant="secondary">
            Shop Now
          </Button>
        </form>
      </div>
    </section>
  );
};

export default GetDiscountSection;

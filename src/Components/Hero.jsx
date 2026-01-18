import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    <section className="relative h-[600px] text-white">
      {/* Background Image */}
      <Image
        src="/imge.png"
        alt="hero background"
        fill
        priority
        className="object-cover z-0"
      />

      {/* Dark Overlay (makes text readable) */}
      <div className="absolute inset-0 bg-black/50 z-10"></div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 h-full flex flex-col md:flex-row items-center gap-8">
        {/* Left Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Buy & Sell Mobile Easily
          </h1>
          <p className="mt-4 text-lg">
            Find the best smartphones at the best prices. Sell your old phone in just a few clicks.
          </p>

          <div className="mt-6 flex justify-center md:justify-start gap-4">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
              Shop Now
            </button>
            <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600">
              Sell Your Phone
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

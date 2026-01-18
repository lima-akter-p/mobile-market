// import React, { useEffect, useState } from "react";
"use client"

import { useEffect, useState } from "react";

const deals = [
  {
    id: 1,
    name: "iPhone 13",
    price: "$799",
    discount: "20% OFF",
    image: "/products/iphone13.jpg",
  },
  {
    id: 2,
    name: "Samsung S22",
    price: "$699",
    discount: "15% OFF",
    image: "/products/galaxys22.jpg",
  },
  {
    id: 3,
    name: "OnePlus Nord",
    price: "$499",
    discount: "25% OFF",
    image: "/products/oneplusnord.jpg",
  },
  {
    id: 4,
    name: "Xiaomi Redmi",
    price: "$299",
    discount: "10% OFF",
    image: "/products/redmi.jpg",
  },
];

const LatestDeals = () => {
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour countdown

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}h : ${m}m : ${s}s`;
  };

  return (
    <section className="mt-20 py-16 bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Flash Sale Banner */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold">🔥 Flash Sale</h2>
          <p className="mt-2">Grab the best deals before time runs out!</p>
          <div className="mt-4 text-xl font-semibold">
            ⏳ Ends in: {formatTime(timeLeft)}
          </div>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white text-gray-900 rounded-xl overflow-hidden shadow-lg relative"
            >
              {/* Discount Badge */}
              <span className="absolute top-3 left-3 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                {deal.discount}
              </span>

              {/* Product Image */}
              {/* <img
                src={deal.image}
                alt={deal.name}
                className="w-full h-56 object-cover"
              /> */}

              {/* Product Info */}
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold">{deal.name}</h3>
                <p className="text-blue-600 font-bold mt-2">{deal.price}</p>
                <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700">
                  View Deal
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestDeals;

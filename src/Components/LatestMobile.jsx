"use client";

import Image from "next/image";

const latestPhones = [
  {
    name: "Samsung Galaxy S26 Ultra",
    image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=800",
    price: "Coming Soon",
  },
  {
    name: "Google Pixel 10 Pro",
    image: "https://ibb.co/LLwyxL2",
    price: "Expected 2025",
  },
  {
    name: "Xiaomi 15 Ultra",
    image: "https://images.unsplash.com/photo-1678685888227-9eaa67f7bdb0?w=800",
    price: "TBA",
  },
  {
    name: "Nothing Phone 3",
    image: "https://images.unsplash.com/photo-1678685888198-0a9b5f9a5b24?w=800",
    price: "Expected 2025",
  },
];

export default function LatestMobile() {
  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          📱 Latest Mobiles
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {latestPhones.map((phone, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transition-transform"
            >
                {/* <Image src={phone.image} width={20} height={20} alt="phone-image">  </Image> */}

              <img
                src={phone.image}
                alt={phone.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="font-semibold text-lg">{phone.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{phone.price}</p>
                <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

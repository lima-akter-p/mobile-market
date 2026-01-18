import React from "react";
import { CheckCircleIcon, ShieldCheckIcon, TruckIcon, ArrowPathIcon } from "@heroicons/react/24/outline";

const features = [
  {
    id: 1,
    name: "Verified Sellers",
    description: "All sellers are verified to ensure authentic products and safe transactions.",
    icon: CheckCircleIcon,
  },
  {
    id: 2,
    name: "Secure Payment",
    description: "Your payments are protected with top-notch security protocols.",
    icon: ShieldCheckIcon,
  },
  {
    id: 3,
    name: "Fast Delivery",
    description: "Get your products delivered quickly with reliable shipping partners.",
    icon: TruckIcon,
  },
  {
    id: 4,
    name: "Easy Return Policy",
    description: "Hassle-free returns if you are not satisfied with your purchase.",
    icon: ArrowPathIcon,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="mt-20 py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose Us</h2>
        <p className="text-gray-600 mb-12">
          We make buying and selling mobile phones simple, secure, and trustworthy.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition duration-300"
            >
              <feature.icon className="w-12 h-12 text-blue-600 mb-4 mx-auto" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.name}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;


"use client";

const reviews = [
  {
    id: 1,
    name: "Rahim Ahmed",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Amazing platform! I sold my old phone within a day and got a great price.",
  },
  {
    id: 2,
    name: "Sara Khan",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Very smooth experience. Delivery was fast and the phone was 100% original.",
  },
  {
    id: 3,
    name: "Aminul Islam",
    rating: 4,
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    review:
      "Secure payment and good customer support. I will buy again for sure.",
  },
  {
    id: 4,
    name: "Nusrat Jahan",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "Best place to buy refurbished phones. Quality exceeded my expectations!",
  },
];

const Testimonials = () => {
  const renderStars = (rating) => "⭐".repeat(rating);

  return (
    <section className="mt-20 py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-4">
          What Our Customers Say
        </h2>
        <p className="text-gray-600 text-center mb-10">
          Trusted by thousands of happy customers
        </p>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {reviews.map((user) => (
            <div
              key={user.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition duration-300 text-center"
            >
              {/* User Image */}
              <img
                src={user.image}
                alt={user.name}
                className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
              />

              {/* Name */}
              <h3 className="text-lg font-semibold text-gray-800">
                {user.name}
              </h3>

              {/* Rating */}
              <div className="text-yellow-500 my-2">
                {renderStars(user.rating)}
              </div>

              {/* Review */}
              <p className="text-gray-600 text-sm">{user.review}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;


const stats = [
  {
    id: 1,
    label: "Active Users",
    value: "25K+",
  },
  {
    id: 2,
    label: "Phones Sold",
    value: "10K+",
  },
  {
    id: 3,
    label: "Verified Sellers",
    value: "2.5K+",
  },
  {
    id: 4,
    label: "Customer Rating",
    value: "4.8/5",
  },
];

const GrowthStats = () => {
  return (
    <section className="mt-20 py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Our Growing Community
        </h2>
        <p className="text-gray-600 mb-10">
          Thousands of users trust Mobile Market for buying and selling phones.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((item) => (
            <div
              key={item.id}
              className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition duration-300"
            >
              <h3 className="text-4xl font-bold text-blue-600">
                {item.value}
              </h3>
              <p className="text-gray-700 mt-2 font-medium">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GrowthStats;

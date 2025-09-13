function Remedies() {
  const remedies = [
    {
      name: "Tulsi Tea",
      use: "Boosts immunity, reduces stress, and supports digestion.",
    },
    {
      name: "Triphala Powder",
      use: "Supports detoxification and improves gut health.",
    },
    {
      name: "Turmeric Milk",
      use: "Reduces inflammation and promotes better sleep.",
    },
    {
      name: "Ginger Water",
      use: "Improves digestion and reduces bloating.",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold text-green-700 mb-4">
        Ayurvedic Remedies
      </h2>
      <p className="text-gray-600 mb-6">
        Explore herbal remedies and natural healing methods for better health.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {remedies.map((remedy, i) => (
          <div
            key={i}
            className="p-6 bg-white border rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-bold text-green-700">{remedy.name}</h3>
            <p className="text-gray-600">{remedy.use}</p>
          </div>
        ))}
      </div>

      <section className="mt-10 bg-green-50 p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold text-green-800 mb-3">
          General Wellness Tips
        </h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Drink warm water throughout the day to aid digestion.</li>
          <li>Practice yoga or pranayama for stress relief.</li>
          <li>Use seasonal, fresh ingredients for cooking.</li>
          <li>Massage with herbal oils to balance Doshas.</li>
        </ul>
      </section>
    </div>
  );
}

export default Remedies;

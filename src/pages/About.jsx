function About() {
  const team = [
    { name: "Dr. Kavya Sharma", role: "Ayurveda Expert" },
    { name: "Rohan Mehta", role: "Nutrition Specialist" },
    { name: "Priya Nair", role: "Yoga & Wellness Coach" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold text-green-700 mb-4">About Us</h2>
      <p className="text-gray-600 mb-6">
        AyurLife helps users live a balanced life through Ayurvedic diet
        management, herbal remedies, and lifestyle practices.
      </p>

      {/* Mission Section */}
      <section className="mb-8 bg-green-50 p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold text-green-800 mb-2">🌱 Our Mission</h3>
        <p className="text-gray-700">
          To bring the wisdom of Ayurveda into modern life by providing
          personalized diet plans, remedies, and holistic wellness tips.
        </p>
      </section>

      {/* Vision Section */}
      <section className="mb-8 bg-yellow-50 p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold text-green-800 mb-2">🌍 Our Vision</h3>
        <p className="text-gray-700">
          We envision a world where everyone can achieve harmony of mind, body,
          and spirit through Ayurveda.
        </p>
      </section>

      {/* Team Section */}
      <section className="mb-8">
        <h3 className="text-xl font-semibold text-green-800 mb-4">👩‍⚕️ Meet Our Team</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <div
              key={i}
              className="p-4 border rounded-lg bg-white shadow hover:shadow-md transition"
            >
              <h4 className="text-lg font-bold text-green-700">{member.name}</h4>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-green-100 p-6 rounded-xl text-center shadow">
        <h3 className="text-xl font-bold text-green-700 mb-2">Join Our Journey 🌿</h3>
        <p className="text-gray-700 mb-4">
          Be part of a community that embraces Ayurveda for health and wellness.
        </p>
        <a
          href="/contact"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
}

export default About;

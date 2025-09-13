import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="text-center space-y-10">
      {/* Hero Section */}
      <section className="space-y-6">
        <h2 className="text-4xl font-extrabold text-green-700">
          Welcome to AyurLife 🌿
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Manage your diet according to Ayurvedic principles. Discover
          personalized diet plans, natural remedies, and lifestyle tips tailored
          to your Dosha.
        </p>
        <div className="space-x-4">
          <Link
            to="/quiz"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Start Dosha Quiz
          </Link>
          <Link
            to="/diet-plans"
            className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600"
          >
            Explore Diet Plans
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-green-700 mb-2">
            🌱 Personalized Diets
          </h3>
          <p className="text-gray-600">
            Get food recommendations that balance your unique Dosha for better
            health.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-green-700 mb-2">
            🍵 Herbal Remedies
          </h3>
          <p className="text-gray-600">
            Learn about Ayurvedic herbs and natural healing methods that support
            your body.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-green-700 mb-2">
            🧘 Lifestyle Tips
          </h3>
          <p className="text-gray-600">
            Discover daily and seasonal routines to live in harmony with nature.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-green-100 p-8 rounded-xl shadow max-w-3xl mx-auto">
        <h3 className="text-2xl font-bold text-green-700 mb-4">
          Start Your Ayurvedic Journey Today!
        </h3>
        <p className="text-gray-700 mb-4">
          Take our short Dosha quiz to discover your body type and unlock
          personalized diet & lifestyle recommendations.
        </p>
        <Link
          to="/quiz"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Take the Quiz
        </Link>
      </section>
    </div>
  );
}

export default Home;

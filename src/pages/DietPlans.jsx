import RecommendationCard from "../features/recommendations/RecommendationCard";

function DietPlans() {
  // Example: answers from a quiz (replace later with dynamic values)
  const fakeAnswers = ["vata", "pitta", "vata"];

  const samplePlans = [
    {
      id: 1,
      dosha: "Vata",
      foods: "Warm soups, ghee, rice, cooked veggies",
      avoid: "Cold drinks, raw salads, dry snacks",
      color: "bg-yellow-100 text-yellow-800",
    },
    {
      id: 2,
      dosha: "Pitta",
      foods: "Cucumber, coconut water, leafy greens",
      avoid: "Spicy foods, tomatoes, fried items",
      color: "bg-red-100 text-red-800",
    },
    {
      id: 3,
      dosha: "Kapha",
      foods: "Light grains (millet, barley), ginger tea, legumes",
      avoid: "Dairy, fried foods, heavy sweets",
      color: "bg-blue-100 text-blue-800",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold text-green-700 mb-4">Diet Plans</h2>
      <p className="text-gray-600 mb-6">
        Personalized Ayurvedic diet plans based on your Dosha.
      </p>

      {/* Recommendation */}
      <RecommendationCard answers={fakeAnswers} />

      {/* Cards for each dosha */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {samplePlans.map((plan) => (
          <div
            key={plan.id}
            className={`p-6 border rounded-2xl shadow-md hover:shadow-lg transition transform hover:scale-105 ${plan.color}`}
          >
            <h3 className="text-xl font-bold mb-3">{plan.dosha} Diet</h3>
            <p className="text-sm">
              <span className="font-semibold">Eat:</span> {plan.foods}
            </p>
            <p className="text-sm mt-2">
              <span className="font-semibold text-red-600">Avoid:</span> {plan.avoid}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DietPlans;

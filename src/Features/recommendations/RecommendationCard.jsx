import { calculateDosha } from "../../utils/calculateDosha";

function RecommendationCard({ answers }) {
  // Use the helper to figure out the dominant dosha
  const dosha = calculateDosha(answers);

  // Simple recommendations for each dosha
  const tips = {
    vata: {
      title: "Vata Diet Recommendations",
      eat: "Warm soups, ghee, rice, cooked vegetables, sweet fruits.",
      avoid: "Cold drinks, raw salads, dry and crunchy snacks.",
    },
    pitta: {
      title: "Pitta Diet Recommendations",
      eat: "Cooling foods like cucumber, coconut water, leafy greens.",
      avoid: "Spicy, fried, and overly salty foods.",
    },
    kapha: {
      title: "Kapha Diet Recommendations",
      eat: "Light grains (millet, barley), legumes, ginger tea.",
      avoid: "Dairy, fried foods, heavy sweets.",
    },
  };

  if (!dosha) {
    return (
      <div className="p-4 border rounded-xl shadow-md bg-white text-gray-600">
        Please complete the quiz to get your recommendations.
      </div>
    );
  }

  return (
    <div className="p-6 border rounded-xl shadow-md bg-white hover:shadow-lg transition">
      <h3 className="text-2xl font-bold text-green-700 mb-2">{tips[dosha].title}</h3>
      <p className="text-gray-700">
        <span className="font-semibold">Eat:</span> {tips[dosha].eat}
      </p>
      <p className="text-red-500 mt-2">
        <span className="font-semibold">Avoid:</span> {tips[dosha].avoid}
      </p>
    </div>
  );
}

export default RecommendationCard;

import { Link } from "react-router-dom";

function Welcome() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50 text-center p-6">
      <h1 className="text-4xl font-bold text-green-700 mb-6">
        🌿 Welcome to AyurLife Diet Platform
      </h1>
      <p className="text-gray-600 max-w-xl mb-8">
        Start your Ayurvedic journey today! Please log in or sign up to continue.
      </p>
      <div className="space-x-4">
        <Link
          to="/login"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600"
        >
          Signup
        </Link>
      </div>
    </div>
  );
}

export default Welcome;

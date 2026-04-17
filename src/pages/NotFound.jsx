import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
      
      {/* BIG 404 */}
      <h1 className="text-7xl font-bold text-[#1f5b49]">404</h1>

      {/* TITLE */}
      <h2 className="text-2xl font-semibold mt-4 text-gray-800">
        Lost in your connections?
      </h2>

      {/* SUBTEXT */}
      <p className="text-gray-500 mt-2 max-w-md">
        This page doesn’t exist. Maybe it’s time to reconnect somewhere else.
      </p>

      {/* BUTTON */}
      <button
        onClick={() => navigate("/")}
        className="mt-6 px-6 py-2 rounded-lg bg-[#1f5b49] text-white hover:bg-[#174437] transition"
      >
        Go Back Home
      </button>
    </div>
  );
};

export default NotFound;
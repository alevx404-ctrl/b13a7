import { useNavigate } from "react-router-dom";

const FriendCard = ({ friend }) => {
  const navigate = useNavigate();

  const statusStyles = {
    overdue: "bg-red-500 text-white",
    "on-track": "bg-green-700 text-white",
    "almost-due": "bg-yellow-400 text-black",
  };

  return (
    <div
      onClick={() => navigate(`/friends/${friend.id}`)}
      className="bg-base-100 rounded-xl shadow p-6 text-center cursor-pointer hover:shadow-lg transition"
    >
      {/* IMAGE */}
      <img
        src={friend.picture}
        alt={friend.name}
        className="w-20 h-20 rounded-full mx-auto object-cover"
      />

      {/* NAME */}
      <h3 className="mt-4 font-semibold text-lg">{friend.name}</h3>

      {/* DAYS */}
      <p className="text-sm text-gray-500">
        {friend.days_since_contact}d ago
      </p>

      {/* TAGS */}
      <div className="flex justify-center flex-wrap gap-2 mt-3">
        {friend.tags.map((tag, i) => (
          <span
            key={i}
            className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700"
          >
            {tag.toUpperCase()}
          </span>
        ))}
      </div>

      {/* STATUS */}
      <div className="mt-3">
        <span
          className={`text-xs px-3 py-1 rounded-full ${
            statusStyles[friend.status]
          }`}
        >
          {friend.status.replace("-", " ")}
        </span>
      </div>
    </div>
  );
};

export default FriendCard;
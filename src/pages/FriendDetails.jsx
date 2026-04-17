import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Phone,
  MessageSquare,
  Video,
  AlarmClock,
  Archive,
  Trash2,
} from "lucide-react";

const FriendDetails = () => {
  const { id } = useParams();

  const [friend, setFriend] = useState(null);

  useEffect(() => {
    fetch("/friends.json")
      .then((res) => res.json())
      .then((data) => {
        const singleFriend = data.find((item) => item.id === parseInt(id));
        setFriend(singleFriend);
      });
  }, [id]);

  const statusStyles = {
    overdue: "bg-red-500 text-white",
    "on-track": "bg-green-600 text-white",
    "almost-due": "bg-yellow-400 text-black",
  };

  const handleCheckIn = (type) => {
    const oldTimeline = JSON.parse(localStorage.getItem("timeline")) || [];

    const today = new Date();

    const newEntry = {
      id: Date.now(),
      type,
      title: `${type} with ${friend.name}`,
      date: today.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    };

    localStorage.setItem(
      "timeline",
      JSON.stringify([newEntry, ...oldTimeline]),
    );

    toast.success(`${type} logged successfully!`);
  };

  if (!friend) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-6">
      {/* LEFT COLUMN */}
      <div className="space-y-4">
        {/* PROFILE CARD */}
        <div className="card bg-base-100 shadow-md p-6 text-center">
          <img
            src={friend.picture}
            alt={friend.name}
            className="w-24 h-24 rounded-full mx-auto object-cover"
          />

          <h2 className="text-2xl font-bold mt-4">{friend.name}</h2>

          <div className="mt-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                statusStyles[friend.status]
              }`}
            >
              {friend.status.replace("-", " ").toUpperCase()}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 justify-center mt-3">
            {friend.tags.map((tag, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="italic mt-4 text-sm opacity-70">"{friend.bio}"</p>

          <p className="mt-3 text-sm">{friend.email}</p>
        </div>

        {/* ACTION BUTTONS */}
        <button className="btn w-full">
          <AlarmClock size={18} /> Snooze 2 Weeks
        </button>

        <button className="btn w-full">
          <Archive size={18} /> Archive
        </button>

        <button className="btn btn-error w-full">
          <Trash2 size={18} /> Delete
        </button>
      </div>

      {/* RIGHT COLUMN */}
      <div className="md:col-span-2 space-y-6">
        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="card bg-base-100 shadow p-5 text-center">
            <h2 className="text-3xl font-bold">{friend.days_since_contact}</h2>
            <p>Days Since Contact</p>
          </div>

          <div className="card bg-base-100 shadow p-5 text-center">
            <h2 className="text-3xl font-bold">{friend.goal}</h2>
            <p>Goal (Days)</p>
          </div>

          <div className="card bg-base-100 shadow p-5 text-center">
            <h2 className="text-2xl font-bold">{friend.next_due_date}</h2>
            <p>Next Due Date</p>
          </div>
        </div>

        {/* GOAL CARD */}
        <div className="card bg-base-100 shadow p-6">
          <div className="flex justify-between items-center">
            <h2 className="font-bold text-lg">Relationship Goal</h2>

            <button className="btn btn-sm">Edit</button>
          </div>

          <p className="mt-3">
            Connect every <b>{friend.goal} days</b>
          </p>
        </div>

        {/* QUICK CHECK IN */}
        <div className="card bg-base-100 shadow p-6">
          <h2 className="font-bold text-lg mb-4">Quick Check-In</h2>

          <div className="grid md:grid-cols-3 gap-4">
            <button
              onClick={() => handleCheckIn("Call")}
              className="btn h-20 flex-col"
            >
              <Phone />
              Call
            </button>

            <button
              onClick={() => handleCheckIn("Text")}
              className="btn h-20 flex-col"
            >
              <MessageSquare />
              Text
            </button>

            <button
              onClick={() => handleCheckIn("Video")}
              className="btn h-20 flex-col"
            >
              <Video />
              Video
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendDetails;

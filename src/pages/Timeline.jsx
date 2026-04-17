import { useEffect, useState } from "react";

import callIcon from "../assets/call.png";
import textIcon from "../assets/text.png";
import videoIcon from "../assets/video.png";

const Timeline = () => {
  const [timeline, setTimeline] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("timeline")) || [];
    setTimeline(data);
  }, []);

  const icons = {
    Call: callIcon,
    Text: textIcon,
    Video: videoIcon,
  };

  // 🔥 FILTER LOGIC
  const filteredTimeline =
    filter === "All"
      ? timeline
      : timeline.filter((item) => item.type === filter);

  return (
    <div className="max-w-4xl mx-auto p-6">

      {/* TITLE */}
      <h1 className="text-4xl font-bold mb-6">
        Timeline
      </h1>

      {/* FILTER */}
      <select
        className="select select-bordered w-52 mb-6"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Call">Call</option>
        <option value="Text">Text</option>
        <option value="Video">Video</option>
      </select>

      {/* ENTRIES */}
      <div className="space-y-4">

        {filteredTimeline.length === 0 ? (
          <p className="text-center opacity-60 mt-10">
            No timeline entries found.
          </p>
        ) : (
          filteredTimeline.map((item) => (
            <div
              key={item.id}
              className="bg-base-100 shadow rounded-lg p-4 flex items-center gap-4"
            >
              <img
                src={icons[item.type]}
                alt={item.type}
                className="w-8 h-8 object-contain"
              />

              <div>
                <h2 className="font-semibold text-lg">
                  {item.title}
                </h2>

                <p className="text-sm opacity-60">
                  {item.date}
                </p>
              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
};

export default Timeline;
import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import FriendCard from "../components/FriendCard";

const Home = () => {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  setLoading(true);

  fetch("/friends.json")
    .then((res) => res.json())
    .then((data) => {
      setTimeout(() => {
        setFriends(data);
        setLoading(false);
      }, 1200); 
    });
}, []);

  return (
    <div>
      <Banner />

      {/* SECTION */}
      <div className="px-4 md:px-8 mt-10 max-w-6xl mx-auto">
        <h2 className="text-xl font-semibold mb-6">Your Friends</h2>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {loading
            ? [...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="bg-base-100 rounded-xl shadow p-6 text-center animate-pulse"
                >
                  <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto"></div>

                  <div className="h-4 bg-gray-300 mt-4 w-1/2 mx-auto rounded"></div>

                  <div className="h-3 bg-gray-300 mt-2 w-1/3 mx-auto rounded"></div>

                  <div className="flex justify-center gap-2 mt-3">
                    <div className="h-5 w-12 bg-gray-300 rounded-full"></div>
                    <div className="h-5 w-12 bg-gray-300 rounded-full"></div>
                  </div>

                  <div className="h-5 w-20 bg-gray-300 mt-3 mx-auto rounded-full"></div>
                </div>
              ))
            : friends.map((friend) => (
                <FriendCard key={friend.id} friend={friend} />
              ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
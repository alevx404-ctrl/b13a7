import { UserPlus } from "lucide-react";

const Banner = () => {
  return (
    <div className="bg-base-200 py-12 px-4 md:px-8 text-center">
      
      {/* TITLE */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
        Friends to keep close in your life
      </h1>

      {/* SUBTITLE */}
      <p className="mt-3 text-gray-500 max-w-xl mx-auto text-sm md:text-base">
        Your personal shelf of meaningful connections. Browse, tend, and nurture
        the relationships that matter most.
      </p>

      {/* BUTTON */}
      <div className="mt-6">
        <button className="btn bg-green-800 text-white hover:bg-green-900 border-none">
          <UserPlus size={18} />
          Add a Friend
        </button>
      </div>

      {/* STATS */}
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
        
        {/* CARD 1 */}
        <div className="bg-base-100 rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold text-green-800">8</h2>
          <p className="text-sm text-gray-500 mt-1">Total Friends</p>
        </div>

        {/* CARD 2 */}
        <div className="bg-base-100 rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold text-green-800">4</h2>
          <p className="text-sm text-gray-500 mt-1">On Track</p>
        </div>

        {/* CARD 3 */}
        <div className="bg-base-100 rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold text-green-800">2</h2>
          <p className="text-sm text-gray-500 mt-1">Need Attention</p>
        </div>

        {/* CARD 4 */}
        <div className="bg-base-100 rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold text-green-800">12</h2>
          <p className="text-sm text-gray-500 mt-1">
            Interactions This Month
          </p>
        </div>

      </div>
    </div>
  );
};

export default Banner;
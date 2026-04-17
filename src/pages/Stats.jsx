import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const Stats = () => {
  // mock data (replace later with real data)
  const data = [
    { name: "Text", value: 10 },
    { name: "Call", value: 6 },
    { name: "Video", value: 4 },
  ];

  const COLORS = {
    Text: "#7E35E1",
    Call: "#244D3F",
    Video: "#37A163",
  };

  return (
    <div className="px-4 md:px-8 py-10 max-w-5xl mx-auto">
      
      {/* TITLE */}
      <h1 className="text-2xl md:text-3xl font-bold mb-2">
        Friendship Analytics
      </h1>

      <p className="text-gray-500 mb-8">
        By Interaction Type
      </p>

      {/* CHART */}
      <div className="flex flex-col items-center">
        <div className="w-full h-72">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                innerRadius={70}   // makes it a ring
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[entry.name]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* LEGEND */}
        <div className="flex gap-6 mt-6 text-sm">
          
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#7E35E1]"></span>
            Text
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#244D3F]"></span>
            Call
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#37A163]"></span>
            Video
          </div>

        </div>
      </div>
    </div>
  );
};

export default Stats;
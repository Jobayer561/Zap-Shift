import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import useAxiosSecure from "../hooks/UseAxiosSecure";
import { AuthContext } from "../Context/AuthContext/AuthContext";

const RiderDashBoardHome = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);

  // Fetch daily delivery stats
  const { data: deliveryStats = [] } = useQuery({
    queryKey: ["rider-delivery-per-day", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/riders/delivery-per-day?email=${user?.email}`
      );
      return res.data;
    },
    enabled: !!user?.email,
  });

  // Compute total deliveries
  const totalDelivered = deliveryStats.reduce(
    (sum, item) => sum + item.deliveredCount,
    0
  );

  return (
    <div className="p-6">
      <h2 className="text-4xl font-bold mb-6">Rider Dashboard</h2>

      {/* Stats */}
      <div className="stats shadow mb-8">
        <div className="stat">
          <div className="stat-figure text-secondary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="inline-block h-8 w-8 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12h3m6 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div className="stat-title text-xl">Total Delivered</div>
          <div className="stat-value">{totalDelivered}</div>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={deliveryStats}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="_id" tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="deliveredCount"
              stroke="#8884d8"
              strokeWidth={3}
              dot={{ r: 5 }}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RiderDashBoardHome;

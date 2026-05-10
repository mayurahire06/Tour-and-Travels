import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function Finance() {
  const [revenueData, setRevenueData] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    // Replace this with API calls
    setRevenueData([
      { month: "Jan", revenue: 4000 },
      { month: "Feb", revenue: 3200 },
      { month: "Mar", revenue: 4500 },
      { month: "Apr", revenue: 5000 },
      { month: "May", revenue: 6100 },
      { month: "Jun", revenue: 7200 },
    ]);

    setTransactions([
      { id: 1, user: "John Doe", amount: 250, status: "Completed", date: "2025-09-20" },
      { id: 2, user: "Jane Smith", amount: 500, status: "Pending", date: "2025-09-21" },
      { id: 3, user: "Mike Johnson", amount: 100, status: "Completed", date: "2025-09-22" },
      { id: 4, user: "Sophia Lee", amount: 750, status: "Failed", date: "2025-09-23" },
    ]);
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Revenue Chart */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-lg font-semibold mb-4">Monthly Revenue</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ r: 6 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Transactions Table */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-lg font-semibold mb-4">Latest Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-sm">
                <th className="p-3">User</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{txn.user}</td>
                  <td className="p-3">${txn.amount}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium 
                        ${
                          txn.status === "Completed"
                            ? "bg-green-100 text-green-600"
                            : txn.status === "Pending"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-red-100 text-red-600"
                        }`}
                    >
                      {txn.status}
                    </span>
                  </td>
                  <td className="p-3 text-sm text-gray-500">{txn.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

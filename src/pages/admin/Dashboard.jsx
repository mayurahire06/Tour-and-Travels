import { useEffect, useState } from "react";
import DashboardCard from "../../components/admin/DashboardCard";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    tours: 0,
    bookings: 0,
    revenue: 0,
  });

  const [tourData, setTourData] = useState([]);
  const [bookingData, setBookingData] = useState([]);

  useEffect(() => {
    // Call backend APIs here
    setStats({
      users: 25,
      tours: 10,
      bookings: 30,
      revenue: 58000,
    });

    setTourData([
      { name: "Jan", tours: 20 },
      { name: "Feb", tours: 30 },
      { name: "Mar", tours: 25 },
      { name: "Mar", tours: 25 },
      { name: "Mar", tours: 25 },
    ]);

    setBookingData([
      { name: "Completed", value: 240 },
      { name: "Pending", value: 60 },
      { name: "Cancelled", value: 20 },
    ]);
  }, []);

  const COLORS = ["#10B981", "#F59E0B", "#EF4444"];

  return (
    <div className="p-6 space-y-6">
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <DashboardCard title="Total Users" value={stats.users} />
        <DashboardCard title="Total Tours" value={stats.tours} />
        <DashboardCard title="Total Bookings" value={stats.bookings} />
        <DashboardCard title="Total Revenue" value={`$${stats.revenue}`} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4">Tours Created (Monthly)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={tourData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tours" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4">Booking Insights</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={bookingData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                dataKey="value"
              >
                {bookingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

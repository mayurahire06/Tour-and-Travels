//instead we are using Dashboard.jsx
// import { useEffect, useState } from "react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

// export default function AdminDashboard() {
//   const [stats, setStats] = useState({
//     tourCount: 0,
//     bookingCount: 0,
//     userCount: 0,
//     totalRevenue: 0,
//   });

//   const [insights, setInsights] = useState({
//     tourTypeDistribution: {},
//     popularDestinations: {},
//     mostBookedTours: {},
//     userDemographics: {},
//     categoryRevenue: {},
//   });

//   return (
//     <div className="p-4 space-y-6">
//       <h1 className="text-2xl font-semibold">Dashboard Overview</h1>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//         <StatCard title="Total Tours" value={stats.tourCount} icon="🗺️" />
//         <StatCard title="Total Bookings" value={stats.bookingCount} icon="🎫" />
//         <StatCard title="Total Users" value={stats.userCount} icon="👥" />
//         <StatCard title="Total Revenue" value={`₹${stats.totalRevenue}`} icon="💰" />
//       </div>

//       <Tabs defaultValue="tours">
//         <TabsList>
//           <TabsTrigger value="tours">Tour Statistics</TabsTrigger>
//           <TabsTrigger value="bookings">Booking Insights</TabsTrigger>
//           <TabsTrigger value="users">User Management</TabsTrigger>
//           <TabsTrigger value="financial">Financial Dashboard</TabsTrigger>
//         </TabsList>

//         <TabsContent value="tours">
//           <InsightTable
//             title="Tour Type Distribution"
//             data={insights.tourTypeDistribution}
//           />
//           <InsightTable
//             title="Most Popular Destinations"
//             data={insights.popularDestinations}
//           />
//         </TabsContent>

//         <TabsContent value="bookings">
//           <InsightTable
//             title="Most Booked Tours"
//             data={insights.mostBookedTours}
//           />
//         </TabsContent>

//         <TabsContent value="users">
//           <InsightTable
//             title="User Demographics"
//             data={insights.userDemographics}
//           />
//         </TabsContent>

//         <TabsContent value="financial">
//           <InsightTable
//             title="Revenue by Tour Category"
//             data={insights.categoryRevenue}
//             isCurrency
//           />
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// }

// // StatCard Component
// function StatCard({ title, value, icon }) {
//   return (
//     <Card className="rounded-2xl shadow" key={title}>
//       <CardContent className="p-4 flex items-center justify-between">
//         <div>
//           <p className="text-sm text-muted-foreground uppercase">{title}</p>
//           <p className="text-xl font-semibold">{value}</p>
//         </div>
//         <div className="text-3xl">{icon}</div>
//       </CardContent>
//     </Card>
//   );
// }

// // InsightTable Component
// function InsightTable({ title, data, isCurrency = false }) {
//   const entries = Object.entries(data);
//   return (
//     <div className="mt-6">
//       <h2 className="text-lg font-semibold mb-2">{title}</h2>
//       <div className="overflow-x-auto border rounded-xl">
//         <table className="min-w-full text-sm">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-4 py-2 text-left">Name</th>
//               <th className="px-4 py-2 text-left">{isCurrency ? "Amount" : "Count"}</th>
//             </tr>
//           </thead>
//           <tbody>
//             {entries.length > 0 ? (
//               entries.map(([key, val]) => (
//                 <tr key={key} className="border-t">
//                   <td className="px-4 py-2">{key}</td>
//                   <td className="px-4 py-2">
//                     {isCurrency
//                       ? `₹${parseFloat(val).toLocaleString("en-IN")}`
//                       : val}
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td className="px-4 py-2" colSpan={2}>
//                   No data available
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

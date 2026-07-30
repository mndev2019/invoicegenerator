// import Header from "../component/Header";
// import {
//   FaUsers,
//   FaFileInvoiceDollar,
//   FaSyncAlt,
//   FaRupeeSign,
// } from "react-icons/fa";

// const Dashboard = ({ toggleSidebar }) => {
//   const cards = [
//     {
//       title: "Total Users",
//       value: "245",
//       icon: <FaUsers />,
//       color: "from-cyan-500 to-blue-500",
//     },
//     {
//       title: "Invoices",
//       value: "125",
//       icon: <FaFileInvoiceDollar />,
//       color: "from-pink-500 to-violet-500",
//     },
//     {
//       title: "Renewals",
//       value: "68",
//       icon: <FaSyncAlt />,
//       color: "from-green-500 to-emerald-500",
//     },
//     {
//       title: "Revenue",
//       value: "₹2.8L",
//       icon: <FaRupeeSign />,
//       color: "from-orange-400 to-red-500",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-[#F3F7FD]">

//       <Header toggleSidebar={toggleSidebar} />

//       <div className="p-8">

//         {/* Cards */}

//         <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

//           {cards.map((card, index) => (

//             <div
//               key={index}
//               className="relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl duration-500 group"
//             >

//               {/* Bubble */}

//               <div className={`absolute w-40 h-40 rounded-full bg-gradient-to-r ${card.color} opacity-20 -right-12 -top-12 group-hover:scale-125 duration-500`}></div>

//               <div className="p-6 relative">

//                 <div className={`inline-flex text-white text-3xl p-4 rounded-2xl bg-gradient-to-r ${card.color}`}>

//                   {card.icon}

//                 </div>

//                 <h4 className="text-gray-500 mt-5">

//                   {card.title}

//                 </h4>

//                 <h2 className="text-4xl font-bold mt-2">

//                   {card.value}

//                 </h2>

//               </div>

//             </div>

//           ))}

//         </div>

//         {/* Tables */}

//         <div className="grid lg:grid-cols-2 gap-8 mt-10">

//           {/* Recent Invoices */}

//           <div className="bg-white rounded-3xl shadow-lg p-6">

//             <h2 className="text-xl font-bold mb-5">
//               Recent Invoices
//             </h2>

//             <table className="w-full">

//               <thead>

//                 <tr className="text-left text-gray-500">

//                   <th>User</th>

//                   <th>Amount</th>

//                   <th>Status</th>

//                 </tr>

//               </thead>

//               <tbody>

//                 <tr className="border-t">

//                   <td className="py-4">Muskan</td>

//                   <td>₹4500</td>

//                   <td>
//                     <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
//                       Paid
//                     </span>
//                   </td>

//                 </tr>

//                 <tr className="border-t">

//                   <td className="py-4">Rahul</td>

//                   <td>₹3200</td>

//                   <td>

//                     <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">

//                       Pending

//                     </span>

//                   </td>

//                 </tr>

//               </tbody>

//             </table>

//           </div>

//           {/* Renewal */}

//           <div className="bg-white rounded-3xl shadow-lg p-6">

//             <h2 className="text-xl font-bold mb-5">

//               Upcoming Renewals

//             </h2>

//             <div className="space-y-5">

//               <div className="flex justify-between bg-indigo-50 rounded-xl p-4">

//                 <div>

//                   <h3 className="font-semibold">

//                     Google Workspace

//                   </h3>

//                   <p className="text-gray-500">

//                     18 July 2026

//                   </p>

//                 </div>

//                 <button className="bg-indigo-600 text-white px-5 rounded-xl">

//                   Renew

//                 </button>

//               </div>

//               <div className="flex justify-between bg-pink-50 rounded-xl p-4">

//                 <div>

//                   <h3 className="font-semibold">

//                     Microsoft 365

//                   </h3>

//                   <p className="text-gray-500">

//                     22 July 2026

//                   </p>

//                 </div>

//                 <button className="bg-pink-600 text-white px-5 rounded-xl">

//                   Renew

//                 </button>

//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default Dashboard;



import React from "react";
import {
  FaUsers,
  FaFileInvoiceDollar,
  FaSyncAlt,
  FaRupeeSign,
  FaBell,
  FaSearch,
  FaArrowUp,
} from "react-icons/fa";
import { HiOutlineUserCircle } from "react-icons/hi2";
import { MdDashboard } from "react-icons/md";
import { useEffect, useState } from "react";
import axios from "axios";
import { Baseurl } from "../API/Baseurl";

function Dashboard() {
 const [dashboard, setDashboard] = useState({
  totalUsers: 0,
  totalInvoices: 0,
  totalRenewals: 0,
  totalRevenue: 0,
  recentInvoices: [],
  upcomingRenewals: [],
  todayActivity: {
    newUsers: 0,
    renewals: 0,
    invoices: 0,
    revenue: 0,
  },
});
  const getDashboard = async () => {
    try {

      const response = await axios.get(`${Baseurl}/dashboard`);

      if (response.data.success) {
        setDashboard(response.data.dashboard);
      }

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDashboard();
  }, []);

  const cards = [
    {
      title: "Customers",
      value: dashboard.totalUsers,
      growth: "",
      icon: <FaUsers />,
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "Invoices",
      value: dashboard.totalInvoices,
      growth: "",
      icon: <FaFileInvoiceDollar />,
      color: "from-pink-500 to-purple-600",
    },
    {
      title: "Renewals",
      value: dashboard.totalRenewals,
      growth: "",
      icon: <FaSyncAlt />,
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "Revenue",
      value: `₹${dashboard.totalRevenue.toLocaleString()}`,
      growth: "",
      icon: <FaRupeeSign />,
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <>
      <div className="min-h-screen bg-[#F4F8FF]">
        {/* Header */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-white">
          <div className="px-8 py-5 flex justify-between items-center">
            <div>
              <p className="text-gray-500">Welcome Back 👋</p>

              <h1 className="text-3xl font-bold text-slate-800">
                CRM Dashboard
              </h1>
            </div>

            <div className="flex items-center gap-5">
              <div className="hidden lg:flex bg-white rounded-2xl shadow-lg px-5 py-3 items-center w-[320px]">
                <FaSearch className="text-gray-400" />

                <input
                  type="text"
                  placeholder="Search..."
                  className="ml-3 w-full bg-transparent outline-none"
                />
              </div>

              <button className="relative bg-white p-4 rounded-2xl shadow-lg">
                <FaBell />
                <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500"></span>
              </button>

              <div className="bg-white rounded-2xl shadow-lg flex items-center gap-3 px-4 py-2">
                <HiOutlineUserCircle className="text-5xl text-[#173A8F]" />

                <div>
                  <h3 className="font-bold">Admin</h3>
                  <p className="text-sm text-gray-500">Super Admin</p>
                </div>
              </div>
            </div>
          </div>
        </header>
        <div className="px-8 mt-8">

          <div className="relative rounded-[35px] overflow-hidden bg-gradient-to-r from-[#173A8F] via-[#2149AA] to-[#4F46E5] p-10 text-white">

            <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-white/10" />

            <div className="absolute right-20 bottom-[-80px] w-60 h-60 rounded-full bg-cyan-300/10" />

            <div className="relative flex justify-between items-center">

              <div>

                <p className="uppercase tracking-[6px] text-sm">

                  GOOGLE WORKSPACE CRM

                </p>

                <h1 className="text-5xl font-bold mt-5">

                  Manage Customers

                </h1>

                <h2 className="text-5xl font-bold">

                  Invoices & Renewals

                </h2>

                <p className="mt-6 text-blue-100 w-[70%]">

                  Everything in one place. Manage customers,
                  subscriptions, invoices and renewals easily.

                </p>

                <button className="mt-8 bg-white text-[#173A8F] px-8 py-3 rounded-2xl font-semibold hover:scale-105 duration-300">

                  View Reports

                </button>

              </div>

              <div>

                <div className="bg-white/10 backdrop-blur-xl rounded-[35px] p-10">

                  <MdDashboard className="text-[150px]" />

                </div>

              </div>

            </div>

          </div>

        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-7 px-8 mt-10">

          {

            cards.map((card, index) => (

              <div

                key={index}

                className="relative overflow-hidden rounded-[30px] bg-white shadow-xl hover:-translate-y-2 duration-500"

              >

                <div className={`absolute w-44 h-44 rounded-full bg-gradient-to-r ${card.color} opacity-10 -top-16 -right-16`} />

                <div className="relative p-7">

                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-3xl text-white bg-gradient-to-r ${card.color}`}>

                    {card.icon}

                  </div>

                  <p className="mt-6 text-gray-500">

                    {card.title}

                  </p>

                  <h1 className="text-5xl font-bold mt-2">

                    {card.value}

                  </h1>

                  <div className="flex items-center gap-2 mt-6">

                    <div className="bg-green-100 rounded-full px-3 py-1 flex items-center gap-2">

                      <FaArrowUp className="text-green-600" />

                      <span className="text-green-700 font-semibold">

                        {card.growth}

                      </span>

                    </div>

                    <p className="text-gray-400">

                      This Month

                    </p>

                  </div>

                </div>

              </div>

            ))

          }

        </div>
        {/* ================= Quick Actions ================= */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-10 px-8">

          <button className="group bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl p-6 text-white shadow-lg hover:scale-[1.03] duration-300">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm opacity-90">Quick Action</p>

                <h2 className="text-xl font-bold mt-2">
                  Add User
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">
                <FaUsers />
              </div>

            </div>

          </button>

          <button className="group bg-gradient-to-r from-violet-500 to-fuchsia-600 rounded-3xl p-6 text-white shadow-lg hover:scale-[1.03] duration-300">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm opacity-90">Quick Action</p>

                <h2 className="text-xl font-bold mt-2">
                  Generate Invoice
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">
                <FaFileInvoiceDollar />
              </div>

            </div>

          </button>

          <button className="group bg-gradient-to-r from-emerald-500 to-green-600 rounded-3xl p-6 text-white shadow-lg hover:scale-[1.03] duration-300">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm opacity-90">Quick Action</p>

                <h2 className="text-xl font-bold mt-2">
                  Renew License
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">
                <FaSyncAlt />
              </div>

            </div>

          </button>

          <button className="group bg-gradient-to-r from-orange-400 to-red-500 rounded-3xl p-6 text-white shadow-lg hover:scale-[1.03] duration-300">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm opacity-90">Quick Action</p>

                <h2 className="text-xl font-bold mt-2">
                  Settings
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">
                ⚙️
              </div>

            </div>

          </button>

        </div>
        {/* ================= Upcoming Renewals + Today's Activity ================= */}

        <div className="grid lg:grid-cols-3 gap-7 mt-10 px-8">

          {/* Upcoming Renewals */}

          <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-7">

            <div className="flex items-center justify-between mb-6">

              <div>

                <h2 className="text-xl font-bold text-slate-800">
                  Upcoming Renewals
                </h2>

                <p className="text-sm text-gray-500">
                  Licenses expiring soon
                </p>

              </div>



            </div>

            <div className="space-y-5">

              {
                dashboard.upcomingRenewals.length > 0 ? (

                  dashboard.upcomingRenewals.map((item) => (

                    <div
                      key={item._id}
                      className="flex items-center justify-between p-5 rounded-2xl bg-gradient-to-r from-cyan-50 to-blue-50 hover:shadow-md duration-300"
                    >

                      <div>

                        <h3 className="font-semibold text-lg">

                          {item.companyName}

                        </h3>

                        <p className="text-gray-500 text-sm mt-1">

                          {item.plan}

                        </p>

                      </div>

                      <div className="text-center">

                        <p className="text-red-500 font-bold">

                          {item.daysLeft} Days Left

                        </p>

                        <p className="text-sm text-gray-500 mt-1">

                          {new Date(item.expiryDate).toLocaleDateString()}

                        </p>

                      </div>

                    </div>

                  ))

                ) : (

                  <div className="text-center py-10 text-gray-500">

                    No Upcoming Renewals

                  </div>

                )
              }

            </div>

          </div>

          {/* Today's Activity */}

          <div className="bg-white rounded-3xl shadow-lg p-7">

            <h2 className="text-xl font-bold text-slate-800 mb-6">
              Today's Activity
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between items-center">

                <span className="text-gray-600">
                  New Users
                </span>

                <span className="font-bold text-cyan-600 text-lg">
                  {dashboard.todayActivity.newUsers}
                </span>

              </div>

              <div className="flex justify-between items-center">

                <span className="text-gray-600">
                  Renewals
                </span>

                <span className="font-bold text-green-600 text-lg">
                  {dashboard.todayActivity.renewals}
                </span>

              </div>

              <div className="flex justify-between items-center">

                <span className="text-gray-600">
                  Invoices
                </span>

                <span className="font-bold text-violet-600 text-lg">
                  {dashboard.todayActivity.invoices}
                </span>

              </div>

              <div className="flex justify-between items-center">

                <span className="text-gray-600">
                  Revenue
                </span>

                <span className="font-bold text-orange-500 text-lg">
                  ₹ {dashboard.todayActivity.revenue.toLocaleString()}
                </span>

              </div>

              <hr />

              <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl text-white p-5">

                <p className="text-sm opacity-80">
                  Today's Summary
                </p>

                <h2 className="text-2xl font-bold mt-2">

                  {
                    dashboard.todayActivity.newUsers +
                      dashboard.todayActivity.invoices +
                      dashboard.todayActivity.renewals > 0
                      ? "Great Work 🚀"
                      : "No Activity Today"
                  }

                </h2>

                <p className="mt-2 text-sm opacity-80">

                  {
                    dashboard.todayActivity.newUsers +
                      dashboard.todayActivity.invoices +
                      dashboard.todayActivity.renewals > 0

                      ? "Today's CRM activities are updated successfully."

                      : "No user, invoice or renewal activity recorded today."

                  }

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;
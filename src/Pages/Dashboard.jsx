import Header from "../component/Header";
import {
  FaUsers,
  FaFileInvoiceDollar,
  FaSyncAlt,
  FaRupeeSign,
} from "react-icons/fa";

const Dashboard = ({ toggleSidebar }) => {
  const cards = [
    {
      title: "Total Users",
      value: "245",
      icon: <FaUsers />,
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "Invoices",
      value: "125",
      icon: <FaFileInvoiceDollar />,
      color: "from-pink-500 to-violet-500",
    },
    {
      title: "Renewals",
      value: "68",
      icon: <FaSyncAlt />,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Revenue",
      value: "₹2.8L",
      icon: <FaRupeeSign />,
      color: "from-orange-400 to-red-500",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F3F7FD]">

      <Header toggleSidebar={toggleSidebar} />

      <div className="p-8">

        {/* Cards */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

          {cards.map((card, index) => (

            <div
              key={index}
              className="relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl duration-500 group"
            >

              {/* Bubble */}

              <div className={`absolute w-40 h-40 rounded-full bg-gradient-to-r ${card.color} opacity-20 -right-12 -top-12 group-hover:scale-125 duration-500`}></div>

              <div className="p-6 relative">

                <div className={`inline-flex text-white text-3xl p-4 rounded-2xl bg-gradient-to-r ${card.color}`}>

                  {card.icon}

                </div>

                <h4 className="text-gray-500 mt-5">

                  {card.title}

                </h4>

                <h2 className="text-4xl font-bold mt-2">

                  {card.value}

                </h2>

              </div>

            </div>

          ))}

        </div>

        {/* Tables */}

        <div className="grid lg:grid-cols-2 gap-8 mt-10">

          {/* Recent Invoices */}

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <h2 className="text-xl font-bold mb-5">
              Recent Invoices
            </h2>

            <table className="w-full">

              <thead>

                <tr className="text-left text-gray-500">

                  <th>User</th>

                  <th>Amount</th>

                  <th>Status</th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-t">

                  <td className="py-4">Muskan</td>

                  <td>₹4500</td>

                  <td>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                      Paid
                    </span>
                  </td>

                </tr>

                <tr className="border-t">

                  <td className="py-4">Rahul</td>

                  <td>₹3200</td>

                  <td>

                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">

                      Pending

                    </span>

                  </td>

                </tr>

              </tbody>

            </table>

          </div>

          {/* Renewal */}

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <h2 className="text-xl font-bold mb-5">

              Upcoming Renewals

            </h2>

            <div className="space-y-5">

              <div className="flex justify-between bg-indigo-50 rounded-xl p-4">

                <div>

                  <h3 className="font-semibold">

                    Google Workspace

                  </h3>

                  <p className="text-gray-500">

                    18 July 2026

                  </p>

                </div>

                <button className="bg-indigo-600 text-white px-5 rounded-xl">

                  Renew

                </button>

              </div>

              <div className="flex justify-between bg-pink-50 rounded-xl p-4">

                <div>

                  <h3 className="font-semibold">

                    Microsoft 365

                  </h3>

                  <p className="text-gray-500">

                    22 July 2026

                  </p>

                </div>

                <button className="bg-pink-600 text-white px-5 rounded-xl">

                  Renew

                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
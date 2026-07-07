import React, { useState } from "react";
import {
    FaUserPlus,
    FaSearch,
    FaUsers,
    FaUserCheck,
    FaUserTimes,
    FaSyncAlt,
    FaEye,
    FaEdit,
    FaTrash,
    FaFileInvoiceDollar,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ViewUser() {
    const navigate = useNavigate("");
    const users = [
        {
            id: 1,
            company: "ABC Pvt Ltd",
            admin: "Muskan Sharma",
            email: "muskan@gmail.com",
            plan: "Business Starter",
            license: 10,
            expiry: "15 Jul 2027",
            status: "Active",
        },
        {
            id: 2,
            company: "Tech Solutions",
            admin: "Rahul Singh",
            email: "rahul@gmail.com",
            plan: "Business Standard",
            license: 25,
            expiry: "21 Aug 2026",
            status: "Renewal Due",
        },
        {
            id: 3,
            company: "Sky Digital",
            admin: "Amit Verma",
            email: "amit@gmail.com",
            plan: "Business Plus",
            license: 15,
            expiry: "10 Jan 2026",
            status: "Expired",
        },
        {
            id: 4,
            company: "Web Studio",
            admin: "Riya Gupta",
            email: "riya@gmail.com",
            plan: "Business Standard",
            license: 8,
            expiry: "18 Dec 2026",
            status: "Active",
        },
        {
            id: 5,
            company: "Pixel World",
            admin: "Neha",
            email: "neha@gmail.com",
            plan: "Business Starter",
            license: 5,
            expiry: "09 Sep 2026",
            status: "Active",
        },
    ];

    const [search, setSearch] = useState("");

    const filteredUsers = users.filter(
        (item) =>
            item.company.toLowerCase().includes(search.toLowerCase()) ||
            item.admin.toLowerCase().includes(search.toLowerCase()) ||
            item.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#f5f7fb] p-8">

            {/* Header */}

            <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-8">

                <div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Users
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage all Google Workspace customers
                    </p>

                </div>

                <button
                    onClick={() => navigate('/add-user')}
                    className="flex items-center gap-3 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 duration-300">

                    <FaUserPlus />

                    Add User

                </button>

            </div>

            {/* Stats */}

            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-5 mb-8">

                <div className="bg-white rounded-3xl shadow-lg p-6 border-l-4 border-blue-600">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-gray-500">Total Users</p>

                            <h2 className="text-3xl font-bold mt-2">
                                245
                            </h2>

                        </div>

                        <FaUsers className="text-4xl text-blue-600" />

                    </div>

                </div>

                <div className="bg-white rounded-3xl shadow-lg p-6 border-l-4 border-green-500">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-gray-500">Active</p>

                            <h2 className="text-3xl font-bold mt-2">
                                210
                            </h2>

                        </div>

                        <FaUserCheck className="text-4xl text-green-500" />

                    </div>

                </div>

                <div className="bg-white rounded-3xl shadow-lg p-6 border-l-4 border-red-500">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-gray-500">Expired</p>

                            <h2 className="text-3xl font-bold mt-2">
                                20
                            </h2>

                        </div>

                        <FaUserTimes className="text-4xl text-red-500" />

                    </div>

                </div>

                <div className="bg-white rounded-3xl shadow-lg p-6 border-l-4 border-orange-500">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-gray-500">
                                Renewal Due
                            </p>

                            <h2 className="text-3xl font-bold mt-2">
                                15
                            </h2>

                        </div>

                        <FaSyncAlt className="text-4xl text-orange-500" />

                    </div>

                </div>

            </div>

            {/* Search & Filter */}

            <div className="bg-white rounded-3xl shadow-lg p-5 mb-8">

                <div className="grid lg:grid-cols-4 gap-5">

                    <div className="relative lg:col-span-2">

                        <FaSearch className="absolute top-4 left-4 text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search company, admin or email..."
                            className="w-full border rounded-xl py-3 pl-12 pr-4 outline-none focus:border-indigo-500"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <select className="border rounded-xl px-4 outline-none">

                        <option>All Plans</option>

                        <option>Business Starter</option>

                        <option>Business Standard</option>

                        <option>Business Plus</option>

                    </select>

                    <select className="border rounded-xl px-4 outline-none">

                        <option>All Status</option>

                        <option>Active</option>

                        <option>Expired</option>

                        <option>Renewal Due</option>

                    </select>

                </div>

            </div>

            {/* Table */}

            <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">

                            <tr>

                                <th className="py-4 px-4 text-left">#</th>

                                <th className="text-left">Company</th>

                                <th className="text-left">Admin</th>

                                <th className="text-left">Email</th>

                                <th className="text-left">Plan</th>

                                <th className="text-center">License</th>

                                <th className="text-center">Expiry</th>

                                <th className="text-center">Status</th>

                                <th className="text-center">Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredUsers.map((item, index) => (
                                <tr
                                    key={item.id}
                                    className="border-b hover:bg-indigo-50 duration-300"
                                >
                                    <td className="py-4 px-4">{index + 1}</td>

                                    <td className="font-semibold">{item.company}</td>

                                    <td>{item.admin}</td>

                                    <td>{item.email}</td>

                                    <td>{item.plan}</td>

                                    <td className="text-center">{item.license}</td>

                                    <td className="text-center">{item.expiry}</td>
                                    <td className="text-center">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === "Active"
                                                ? "bg-green-100 text-green-700"
                                                : item.status === "Expired"
                                                    ? "bg-red-100 text-red-700"
                                                    : "bg-yellow-100 text-yellow-700"
                                                }`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="flex justify-center gap-2">

                                            {/* View */}
                                            {/* <button
                                                title="View"
                                                className="h-9 w-9 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white duration-300 flex items-center justify-center"
                                            >
                                                <FaEye />
                                            </button> */}

                                            {/* Edit */}
                                            <button
                                                title="Edit"
                                                className="h-9 w-9 rounded-lg bg-green-100 text-green-600 hover:bg-green-600 hover:text-white duration-300 flex items-center justify-center"
                                            >
                                                <FaEdit />
                                            </button>


                                            {/* Renew */}
                                            <button
                                                title="Renew"
                                                onClick={() =>
                                                    navigate("/renew-subscription", {
                                                        state: item,
                                                    })
                                                }
                                                className="h-9 w-9 rounded-lg bg-yellow-100 text-yellow-600 hover:bg-yellow-500 hover:text-white duration-300 flex items-center justify-center"
                                            >
                                                <FaSyncAlt />
                                            </button>

                                            {/* Invoice */}
                                            <button
                                                title="Generate Invoice"
                                                onClick={() =>
                                                    navigate("/generate-invoice", {
                                                        state: item,
                                                    })
                                                }
                                                className="h-9 w-9 rounded-lg bg-purple-100 text-purple-600 hover:bg-purple-600 hover:text-white duration-300 flex items-center justify-center"
                                            >
                                                <FaFileInvoiceDollar />
                                            </button>

                                            {/* Delete */}
                                            <button
                                                title="Delete"
                                                className="h-9 w-9 rounded-lg bg-red-100 text-red-600 hover:bg-red-600 hover:text-white duration-300 flex items-center justify-center"
                                            >
                                                <FaTrash />
                                            </button>

                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={9}
                                        className="text-center py-10 text-gray-500"
                                    >
                                        No users found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Bottom */}

                <div className="flex flex-col lg:flex-row justify-between items-center px-6 py-5 bg-gray-50 border-t gap-4">

                    <p className="text-gray-500 text-sm">
                        Showing{" "}
                        <span className="font-semibold">
                            {filteredUsers.length}
                        </span>{" "}
                        of{" "}
                        <span className="font-semibold">
                            {users.length}
                        </span>{" "}
                        Users
                    </p>

                    {/* Pagination */}

                    <div className="flex gap-2">

                        <button className="px-4 py-2 rounded-lg border hover:bg-indigo-600 hover:text-white duration-300">
                            Previous
                        </button>

                        <button className="h-10 w-10 rounded-lg bg-indigo-600 text-white">
                            1
                        </button>

                        <button className="h-10 w-10 rounded-lg border hover:bg-indigo-600 hover:text-white duration-300">
                            2
                        </button>

                        <button className="h-10 w-10 rounded-lg border hover:bg-indigo-600 hover:text-white duration-300">
                            3
                        </button>

                        <button className="px-4 py-2 rounded-lg border hover:bg-indigo-600 hover:text-white duration-300">
                            Next
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ViewUser;
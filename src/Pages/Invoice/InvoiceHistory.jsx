import React, { useState } from "react";
import {
    FaSearch,
    FaFileInvoiceDollar,
    FaCheckCircle,
    FaClock,
    FaMoneyBillWave,
    FaEye,
    FaDownload,
    FaPrint,
    FaTrash,
} from "react-icons/fa";

function InvoiceHistory() {
    const invoices = [
        {
            id: 1,
            invoiceNo: "INV-1001",
            company: "ABC Pvt Ltd",
            plan: "Business Starter",
            amount: 1888,
            date: "15 Jul 2026",
            status: "Paid",
        },
        {
            id: 2,
            invoiceNo: "INV-1002",
            company: "Tech Solutions",
            plan: "Business Standard",
            amount: 4520,
            date: "18 Jul 2026",
            status: "Pending",
        },
        {
            id: 3,
            invoiceNo: "INV-1003",
            company: "Sky Digital",
            plan: "Business Plus",
            amount: 9320,
            date: "22 Jul 2026",
            status: "Paid",
        },
        {
            id: 4,
            invoiceNo: "INV-1004",
            company: "Web Studio",
            plan: "Business Starter",
            amount: 1350,
            date: "28 Jul 2026",
            status: "Cancelled",
        },
        {
            id: 5,
            invoiceNo: "INV-1005",
            company: "Pixel World",
            plan: "Business Standard",
            amount: 6450,
            date: "30 Jul 2026",
            status: "Paid",
        },
    ];

    const [search, setSearch] = useState("");

    const filteredInvoices = invoices.filter(
        (item) =>
            item.company.toLowerCase().includes(search.toLowerCase()) ||
            item.invoiceNo.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#f5f7fb] p-8">

            {/* Header */}

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Invoice History
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage all generated invoices
                    </p>

                </div>

                <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2">

                    <FaFileInvoiceDollar />

                    All Invoices

                </div>

            </div>

            {/* Stats */}

            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-5 mb-8">

                <div className="bg-white rounded-3xl shadow-lg p-6 border-l-4 border-indigo-600">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-gray-500">
                                Total Invoices
                            </p>

                            <h2 className="text-3xl font-bold mt-2">
                                125
                            </h2>

                        </div>

                        <FaFileInvoiceDollar className="text-4xl text-indigo-600" />

                    </div>

                </div>

                <div className="bg-white rounded-3xl shadow-lg p-6 border-l-4 border-green-500">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-gray-500">
                                Paid
                            </p>

                            <h2 className="text-3xl font-bold mt-2">
                                100
                            </h2>

                        </div>

                        <FaCheckCircle className="text-4xl text-green-500" />

                    </div>

                </div>

                <div className="bg-white rounded-3xl shadow-lg p-6 border-l-4 border-yellow-500">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-gray-500">
                                Pending
                            </p>

                            <h2 className="text-3xl font-bold mt-2">
                                20
                            </h2>

                        </div>

                        <FaClock className="text-4xl text-yellow-500" />

                    </div>

                </div>

                <div className="bg-white rounded-3xl shadow-lg p-6 border-l-4 border-cyan-500">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-gray-500">
                                Revenue
                            </p>

                            <h2 className="text-3xl font-bold mt-2">
                                ₹5.4L
                            </h2>

                        </div>

                        <FaMoneyBillWave className="text-4xl text-cyan-500" />

                    </div>

                </div>

            </div>

            {/* Search */}

            <div className="bg-white rounded-3xl shadow-lg p-5 mb-8">

                <div className="grid lg:grid-cols-3 gap-5">

                    <div className="relative lg:col-span-2">

                        <FaSearch className="absolute left-4 top-4 text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search Invoice No or Company..."
                            className="w-full border rounded-xl py-3 pl-12 outline-none focus:border-indigo-500"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <select className="border rounded-xl px-4 outline-none">

                        <option>All Status</option>

                        <option>Paid</option>

                        <option>Pending</option>

                        <option>Cancelled</option>

                    </select>

                </div>

            </div>
            {/* Invoice Table */}

            <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white">

                            <tr>

                                <th className="py-4 px-4 text-left">#</th>

                                <th className="text-left">Invoice No</th>

                                <th className="text-left">Company</th>

                                <th className="text-left">Plan</th>

                                <th className="text-center">Amount</th>

                                <th className="text-center">Date</th>

                                <th className="text-center">Status</th>

                                <th className="text-center">Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredInvoices.map((item, index) => (

                                <tr
                                    key={item.id}
                                    className="border-b hover:bg-indigo-50 duration-300"
                                >

                                    <td className="py-4 px-4">
                                        {index + 1}
                                    </td>

                                    <td className="font-semibold text-indigo-600">
                                        {item.invoiceNo}
                                    </td>

                                    <td className="font-semibold">
                                        {item.company}
                                    </td>

                                    <td>
                                        {item.plan}
                                    </td>

                                    <td className="text-center font-semibold text-green-600">
                                        ₹ {item.amount.toLocaleString()}
                                    </td>

                                    <td className="text-center">
                                        {item.date}
                                    </td>

                                    <td className="text-center">

                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === "Paid"
                                                    ? "bg-green-100 text-green-700"
                                                    : item.status === "Pending"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {item.status}
                                        </span>

                                    </td>

                                    <td>

                                        <div className="flex justify-center gap-2">

                                            {/* View */}

                                            <button
                                                title="View Invoice"
                                                className="h-9 w-9 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white duration-300 flex items-center justify-center"
                                            >
                                                <FaEye />
                                            </button>

                                            {/* Download */}

                                            <button
                                                title="Download PDF"
                                                className="h-9 w-9 rounded-lg bg-green-100 text-green-600 hover:bg-green-600 hover:text-white duration-300 flex items-center justify-center"
                                            >
                                                <FaDownload />
                                            </button>

                                            {/* Print */}

                                            <button
                                                title="Print Invoice"
                                                className="h-9 w-9 rounded-lg bg-purple-100 text-purple-600 hover:bg-purple-600 hover:text-white duration-300 flex items-center justify-center"
                                            >
                                                <FaPrint />
                                            </button>

                                            {/* Delete */}

                                            <button
                                                title="Delete Invoice"
                                                className="h-9 w-9 rounded-lg bg-red-100 text-red-600 hover:bg-red-600 hover:text-white duration-300 flex items-center justify-center"
                                            >
                                                <FaTrash />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                            {filteredInvoices.length === 0 && (

                                <tr>

                                    <td
                                        colSpan={8}
                                        className="text-center py-10 text-gray-500"
                                    >

                                        No Invoices Found.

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
                            {filteredInvoices.length}
                        </span>{" "}
                        of{" "}
                        <span className="font-semibold">
                            {invoices.length}
                        </span>{" "}
                        Invoices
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

export default InvoiceHistory;
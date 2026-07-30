import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import {
    FaHistory,
    FaMoneyBillWave,
    FaCheckCircle,
    FaClock,
    FaSearch,
    FaTrash,
} from "react-icons/fa";

import { Baseurl } from "../../API/Baseurl";
function RenewalHistory() {
    const [renewals, setRenewals] = useState([]);
    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState("");

    const [paymentStatus, setPaymentStatus] = useState("All");
    const getRenewals = async () => {

        try {

            setLoading(true);

            const response = await axios.get(`${Baseurl}/renewals`);

            if (response.data.success) {

                setRenewals(response.data.data);

            }

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };
    useEffect(() => {

        getRenewals();

    }, []);
    const totalRenewals = renewals.length;

    const paidRenewals = renewals.filter(
        item => item.paymentStatus === "Paid"
    ).length;

    const pendingRenewals = renewals.filter(
        item => item.paymentStatus === "Pending"
    ).length;

    const totalRevenue = renewals.reduce(
        (sum, item) => sum + item.amount,
        0
    );
    const filteredRenewals = useMemo(() => {

        return renewals.filter((item) => {

            const searchMatch =

                item.userId?.companyName
                    ?.toLowerCase()
                    .includes(search.toLowerCase()) ||

                item.userId?.adminName
                    ?.toLowerCase()
                    .includes(search.toLowerCase()) ||

                item.userId?.email
                    ?.toLowerCase()
                    .includes(search.toLowerCase());

            const statusMatch =

                paymentStatus === "All" ||

                item.paymentStatus === paymentStatus;

            return searchMatch && statusMatch;

        });

    }, [renewals, search, paymentStatus]);
    const deleteRenewal = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this renewal?"
        );

        if (!confirmDelete) return;

        try {

            const response = await axios.delete(
                `${Baseurl}/renewals/${id}`
            );

            toast.success(response.data.message);

            getRenewals();

        }

        catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }

    };

    return (

        <div className="min-h-screen bg-[#f5f7fb] p-8">

            
                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h1 className="text-3xl font-bold text-slate-800">

                            Renewal History

                        </h1>

                        <p className="text-gray-500 mt-2">

                            Manage all subscription renewals

                        </p>

                    </div>
                      </div>
                    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

                        {/* Total Renewals */}

                        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="text-sm opacity-90">
                                        Total Renewals
                                    </p>

                                    <h2 className="text-3xl font-bold mt-2">
                                        {totalRenewals}
                                    </h2>

                                </div>

                                <FaHistory className="text-5xl opacity-30" />

                            </div>

                        </div>

                        {/* Paid */}

                        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="text-sm opacity-90">
                                        Paid Renewals
                                    </p>

                                    <h2 className="text-3xl font-bold mt-2">
                                        {paidRenewals}
                                    </h2>

                                </div>

                                <FaCheckCircle className="text-5xl opacity-30" />

                            </div>

                        </div>

                        {/* Pending */}

                        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="text-sm opacity-90">
                                        Pending Payments
                                    </p>

                                    <h2 className="text-3xl font-bold mt-2">
                                        {pendingRenewals}
                                    </h2>

                                </div>

                                <FaClock className="text-5xl opacity-30" />

                            </div>

                        </div>

                        {/* Revenue */}

                        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="text-sm opacity-90">
                                        Total Revenue
                                    </p>

                                    <h2 className="text-3xl font-bold mt-2">
                                        ₹ {totalRevenue.toLocaleString()}
                                    </h2>

                                </div>

                                <FaMoneyBillWave className="text-5xl opacity-30" />

                            </div>

                        </div>

                    </div>
                    <div className="bg-white rounded-2xl shadow-lg p-5 mb-8">

                        <div className="flex flex-col md:flex-row gap-4 justify-between">

                            {/* Search */}

                            <div className="relative flex-1">

                                <FaSearch className="absolute left-4 top-4 text-gray-400" />

                                <input

                                    type="text"

                                    placeholder="Search Company / Admin / Email"

                                    value={search}

                                    onChange={(e) => setSearch(e.target.value)}

                                    className="w-full border rounded-xl pl-11 pr-4 py-3 outline-none focus:border-indigo-500"

                                />

                            </div>

                            {/* Filter */}

                            <select

                                value={paymentStatus}

                                onChange={(e) => setPaymentStatus(e.target.value)}

                                className="border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"

                            >

                                <option value="All">All Payments</option>

                                <option value="Paid">Paid</option>

                                <option value="Pending">Pending</option>

                            </select>

                        </div>

                    </div>
                    <div className="bg-white rounded-2xl shadow-lg overflow-x-auto">

                        <table className="w-full">

                            <thead className="bg-slate-100">

                                <tr className="text-left">

                                    <th className="px-6 py-4">Company</th>

                                    <th className="px-6 py-4">Admin</th>

                                    <th className="px-6 py-4">Plan</th>

                                    <th className="px-6 py-4">License</th>

                                    <th className="px-6 py-4">Renewal Date</th>

                                    <th className="px-6 py-4">Previous Expiry</th>

                                    <th className="px-6 py-4">New Expiry</th>

                                    <th className="px-6 py-4">Amount</th>

                                    <th className="px-6 py-4">Payment</th>

                                    <th className="px-6 py-4 text-center">Actions</th>

                                </tr>

                            </thead>

                            <tbody>

                                {
                                    filteredRenewals.length > 0 ? (

                                        filteredRenewals.map((item) => (

                                            <tr
                                                key={item._id}
                                                className="border-b hover:bg-slate-50 duration-300"
                                            >

                                                {/* Company */}

                                                <td className="px-6 py-4 font-semibold">
                                                    {item.userId?.companyName}
                                                </td>

                                                {/* Admin */}

                                                <td className="px-6 py-4">
                                                    {item.userId?.adminName}
                                                </td>

                                                {/* Plan */}

                                                <td className="px-6 py-4">
                                                    {item.plan}
                                                </td>

                                                {/* new License */}

                                                <td className="px-6 py-4">
                                                    {item.newLicense}
                                                </td>

                                                {/* Renewal Date */}

                                                <td className="px-6 py-4">
                                                    {new Date(item.renewalDate).toLocaleDateString()}
                                                </td>

                                                {/* Previous Expiry */}

                                                <td className="px-6 py-4">
                                                    {new Date(item.previousExpiryDate).toLocaleDateString()}
                                                </td>

                                                {/* New Expiry */}

                                                <td className="px-6 py-4">
                                                    {new Date(item.newExpiryDate).toLocaleDateString()}
                                                </td>

                                                {/* Amount */}

                                                <td className="px-6 py-4 font-semibold text-indigo-600">
                                                    ₹ {item.amount.toLocaleString()}
                                                </td>

                                                {/* Payment */}

                                                <td className="px-6 py-4">

                                                    <span
                                                        className={`px-3 py-1 rounded-full text-sm font-medium
                                    ${item.paymentStatus === "Paid"
                                                                ? "bg-green-100 text-green-700"
                                                                : "bg-orange-100 text-orange-700"
                                                            }`}
                                                    >
                                                        {item.paymentStatus}
                                                    </span>

                                                </td>

                                                {/* Actions */}

                                                <td className="px-6 py-4">

                                                    <div className="flex justify-center gap-2">

                                                        {/* <button
                                                            className="h-9 w-9 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white duration-300"
                                                        >
                                                            👁
                                                        </button> */}

                                                        <button
                                                            onClick={() => deleteRenewal(item._id)}
                                                           className="h-9 w-9 rounded-lg bg-red-100 text-red-600 hover:bg-red-600 hover:text-white duration-300 flex items-center justify-center"
                                                        >
                                                            <FaTrash/>
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>

                                            <td
                                                colSpan="10"
                                                className="text-center py-16 text-gray-500"
                                            >

                                                No Renewal History Found

                                            </td>

                                        </tr>

                                    )
                                }

                            </tbody>

                        </table>

                    </div>

              
           
        </div>

    );
}


export default RenewalHistory;

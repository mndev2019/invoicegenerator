import React, { useMemo, useState } from "react";
import {
    FaSyncAlt,
    FaBuilding,
    FaUser,
    FaEnvelope,
    FaPhoneAlt,
    FaGoogle,
    FaCalendarAlt,
    FaLayerGroup,
} from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Baseurl } from "../../API/Baseurl";
import { toast } from "react-toastify";


function RenewSubscription() {

    const location = useLocation();
    const navigate = useNavigate();
    const customer = location.state || {};
    const [loading, setLoading] = useState(false);
    const [renew, setRenew] = useState({
        newPlan: customer.plan || "Business Starter",
        newLicense: customer.license || 1,
        duration: customer.duration || "1 Year",
        price: 160,
        gst: 18,
        discount: 0,
        paymentStatus: "Paid",
        remarks: "",
    });
    const calculateExpiryDate = () => {

        const expiry = customer.expiryDate
            ? new Date(customer.expiryDate)
            : new Date();

        switch (renew.duration) {

            case "1 Month":
                expiry.setMonth(expiry.getMonth() + 1);
                break;

            case "3 Months":
                expiry.setMonth(expiry.getMonth() + 3);
                break;

            case "6 Months":
                expiry.setMonth(expiry.getMonth() + 6);
                break;

            case "1 Year":
                expiry.setFullYear(expiry.getFullYear() + 1);
                break;

            case "2 Years":
                expiry.setFullYear(expiry.getFullYear() + 2);
                break;

            case "3 Years":
                expiry.setFullYear(expiry.getFullYear() + 3);
                break;

            default:
                break;
        }

        return expiry;
    };
    const billing = useMemo(() => {

        const subtotal =
            Number(renew.newLicense) * Number(renew.price);

        const gstAmount =
            subtotal * Number(renew.gst) / 100;

        const total =
            subtotal + gstAmount - Number(renew.discount);

        return {
            subtotal,
            gstAmount,
            total,
        };

    }, [renew]);


    const handleChange = (e) => {
        setRenew({
            ...renew,
            [e.target.name]: e.target.value,
        });
    };



    const handleRenew = async () => {

        try {

            setLoading(true);

            const payload = {

                userId: customer._id,

                duration: renew.duration,

                newPlan: renew.newPlan,

                newLicense: Number(renew.newLicense),

                amount: Number(billing.total),

                paymentStatus: renew.paymentStatus,

                remarks: renew.remarks,

                newExpiryDate: calculateExpiryDate(),

            };

            const response = await axios.post(

                `${Baseurl}/renewals`,

                payload

            );

            toast.success(response.data.message);

            // navigate("/renewal-history");

        }

        catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                "Something went wrong"

            );

        }

        finally {

            setLoading(false);

        }

    };

    if (!customer.companyName) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-2xl font-bold text-red-500">
                    No Customer Selected
                </h2>
            </div>
        );
    }

    return (

        <div className="min-h-screen bg-[#f5f7fb] p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}

                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h1 className="text-3xl font-bold text-slate-800">
                            Renew Subscription
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Upgrade or renew Google Workspace subscription
                        </p>

                    </div>

                    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2">

                        <FaSyncAlt />

                        Renew

                    </div>

                </div>

                <div className="grid lg:grid-cols-3 gap-7">

                    {/* Left */}

                    <div className="lg:col-span-2 space-y-7">

                        {/* Customer Details */}

                        <div className="bg-white rounded-3xl shadow-lg p-7">

                            <h2 className="text-xl font-bold mb-6">
                                Customer Details
                            </h2>

                            <div className="grid md:grid-cols-2 gap-5">

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Company
                                    </label>

                                    <div className="relative">

                                        <FaBuilding className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            value={customer.companyName}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Admin
                                    </label>

                                    <div className="relative">

                                        <FaUser className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            value={customer.adminName}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Email
                                    </label>

                                    <div className="relative">

                                        <FaEnvelope className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            value={customer.email}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Phone
                                    </label>

                                    <div className="relative">

                                        <FaPhoneAlt className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            value={customer.phone}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* Current Subscription */}

                        <div className="bg-white rounded-3xl shadow-lg p-7">

                            <h2 className="text-xl font-bold mb-6">
                                Current Subscription
                            </h2>

                            <div className="grid md:grid-cols-2 gap-5">

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Current Plan
                                    </label>

                                    <div className="relative">

                                        <FaGoogle className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            value={customer.plan}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Current Licenses
                                    </label>

                                    <input
                                        value={customer.license}
                                        readOnly
                                        className="w-full border rounded-xl px-4 py-3 bg-slate-50"
                                    />

                                </div>

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Expiry Date
                                    </label>

                                    <div className="relative">

                                        <FaCalendarAlt className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            value={
                                                customer.expiryDate
                                                    ? new Date(customer.expiryDate).toLocaleDateString()
                                                    : "-"
                                            }
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Current Status
                                    </label>

                                    <div className="relative">

                                        <FaLayerGroup className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            value={customer.status}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                            </div>

                        </div>
                        {/* Renewal Details */}

                        <div className="bg-white rounded-3xl shadow-lg p-7">

                            <h2 className="text-xl font-bold mb-6">
                                Renewal Details
                            </h2>

                            <div className="grid md:grid-cols-2 gap-5">

                                {/* New Plan */}

                                <div>

                                    <label className="block mb-2 font-medium">
                                        New Plan
                                    </label>

                                    <select
                                        name="newPlan"
                                        value={renew.newPlan}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                    >
                                        <option>Business Starter</option>
                                        <option>Business Standard</option>
                                        <option>Business Plus</option>
                                     
                                    </select>

                                </div>

                                {/* Licenses */}

                                <div>

                                    <label className="block mb-2 font-medium">
                                        New Licenses
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        name="newLicense"
                                        value={renew.newLicense}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                    />

                                </div>

                                {/* Duration */}

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Renewal Duration
                                    </label>

                                    <select
                                        name="duration"
                                        value={renew.duration}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                    >
                                        <option>1 Month</option>
                                        <option>3 Months</option>
                                        <option>6 Months</option>
                                        <option>1 Year</option>
                                        <option>2 Years</option>
                                        <option>3 Years</option>
                                    </select>

                                </div>

                                {/* Price */}

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Price Per License
                                    </label>

                                    <input
                                        type="number"
                                        name="price"
                                        value={renew.price}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                    />

                                </div>

                                {/* GST */}

                                <div>

                                    <label className="block mb-2 font-medium">
                                        GST (%)
                                    </label>

                                    <select
                                        name="gst"
                                        value={renew.gst}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                    >
                                        <option value={0}>0%</option>
                                        <option value={5}>5%</option>
                                        <option value={12}>12%</option>
                                        <option value={18}>18%</option>
                                        <option value={28}>28%</option>
                                    </select>

                                </div>

                                {/* Discount */}

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Discount (₹)
                                    </label>

                                    <input
                                        type="number"
                                        name="discount"
                                        value={renew.discount}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                    />

                                </div>
                                <div>
                                    <label className="block mb-2 font-medium">
                                        Payment Status
                                    </label>

                                    <select
                                        name="paymentStatus"
                                        value={renew.paymentStatus}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl px-4 py-3"
                                    >
                                        <option value="Paid">Paid</option>
                                        <option value="Pending">Pending</option>
                                    </select>
                                </div>
                                <div className="md:col-span-2">

                                    <label className="block mb-2 font-medium">
                                        Remarks
                                    </label>

                                    <textarea
                                        rows={3}
                                        name="remarks"
                                        value={renew.remarks}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl px-4 py-3"
                                    />

                                </div>

                            </div>

                        </div>

                    </div>
                    {/* Right Side */}

                    <div>

                        <div className="bg-white rounded-3xl shadow-lg p-7 sticky top-6">

                            <h2 className="text-xl font-bold mb-6">
                                Renewal Summary
                            </h2>

                            <div className="space-y-5">

                                <div className="flex justify-between">
                                    <span>Selected Plan</span>
                                    <span className="font-semibold">
                                        {renew.newPlan}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Licenses</span>
                                    <span className="font-semibold">
                                        {renew.newLicense}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Duration</span>
                                    <span className="font-semibold">
                                        {renew.duration}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Price / License</span>
                                    <span className="font-semibold">
                                        ₹ {Number(renew.price).toLocaleString()}
                                    </span>
                                </div>

                                <hr />

                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span className="font-semibold">
                                        ₹ {billing.subtotal.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span>GST ({renew.gst}%)</span>
                                    <span className="font-semibold text-green-600">
                                        ₹ {billing.gstAmount.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Discount</span>
                                    <span className="font-semibold text-red-500">
                                        - ₹ {Number(renew.discount).toLocaleString()}
                                    </span>
                                </div>

                                <hr />

                                <div className="flex justify-between text-xl font-bold">

                                    <span>Total</span>

                                    <span className="text-indigo-600">
                                        ₹ {billing.total.toLocaleString()}
                                    </span>

                                </div>

                            </div>

                            {/* Preview */}

                            <div className="mt-8 border-2 border-dashed border-slate-300 rounded-2xl p-5 bg-slate-50">

                                <h3 className="font-bold text-lg mb-4">
                                    Renewal Preview
                                </h3>

                                <div className="space-y-3 text-sm">

                                    <div className="flex justify-between">
                                        <span>Company</span>
                                        <span className="font-semibold">
                                            {customer.companyName}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span>Old Plan</span>
                                        <span>
                                            {customer.plan}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span>New Plan</span>
                                        <span className="font-semibold text-indigo-600">
                                            {renew.newPlan}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span>Old Licenses</span>
                                        <span>{customer.license}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span>New Licenses</span>
                                        <span>{renew.newLicense}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span>Renewal</span>
                                        <span>{renew.duration}</span>
                                    </div>

                                </div>

                            </div>

                            {/* Buttons */}

                            <div className="mt-8 space-y-3">

                                <button
                                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:scale-105 duration-300"
                                    onClick={handleRenew}
                                    disabled={loading}
                                >
                                    {
                                        loading
                                            ?
                                            "Renewing..."
                                            :
                                            "🔄 Renew Subscription"
                                    }
                                </button>

                                {/* <button
                                    className="w-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white py-3 rounded-xl font-semibold hover:scale-105 duration-300"
                                    onClick={() => alert("Redirect to Generate Invoice")}
                                >
                                    📄 Generate Renewal Invoice
                                </button> */}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default RenewSubscription;
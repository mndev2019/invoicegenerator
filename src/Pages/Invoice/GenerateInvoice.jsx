import React, { useMemo, useState, useEffect } from "react";
import {
    FaFileInvoiceDollar,
    FaBuilding,
    FaEnvelope,
    FaPhoneAlt,
    FaGoogle,
    FaMoneyBillWave,
    FaPercent,
    FaCalendarAlt,
    FaHashtag,
    FaMapMarkerAlt,
    FaUniversity,
} from "react-icons/fa";
import { useLocation } from "react-router-dom";

function GenerateInvoice() {

    const location = useLocation();

    const customer = location.state || {};
    const [company, setCompany] = useState({
        companyName: "",
        email: "",
        phone: "",
        website: "",
        address: "",
        gst: "",
        invoicePrefix: "INV-",
        nextInvoice: "1001",
        bankName: "",
        accountHolder: "",
        accountNumber: "",
        ifsc: "",
        upi: "",
    });

    useEffect(() => {

        const settings = JSON.parse(
            localStorage.getItem("companySettings")
        );

        if (settings) {

            setCompany(settings);

        }

    }, []);

    const [invoice, setInvoice] = useState({

        invoiceNo: "",

        invoiceDate: new Date().toISOString().split("T")[0],

        duration: "1 Year",

        price: 160,

        gst: 18,

        discount: 0,

    });

    useEffect(() => {

        setInvoice((prev) => ({

            ...prev,

            invoiceNo:
                `${company.invoicePrefix}${company.nextInvoice}`,

        }));

    }, [company]);

    const handleChange = (e) => {
        setInvoice({
            ...invoice,
            [e.target.name]: e.target.value,
        });
    };

    const totals = useMemo(() => {

        const subtotal =
            (customer.license || 0) * Number(invoice.price);

        const gstAmount =
            subtotal * Number(invoice.gst) / 100;

        const grandTotal =
            subtotal + gstAmount - Number(invoice.discount);

        return {
            subtotal,
            gstAmount,
            grandTotal,
        };

    }, [invoice, customer]);
    if (!customer.company) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <h2 className="text-2xl font-semibold text-red-500">
                    No Customer Selected
                </h2>
            </div>
        );
    }

    return (

        <div className="min-h-screen bg-slate-100 p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}

                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h1 className="text-3xl font-bold text-slate-800">
                            Generate Invoice
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Google Workspace Invoice Generator
                        </p>

                    </div>

                    <div className="bg-indigo-600 text-white px-5 py-3 rounded-xl flex items-center gap-2">

                        <FaFileInvoiceDollar />

                        Generate Invoice

                    </div>

                </div>

                <div className="grid lg:grid-cols-3 gap-7">

                    {/* Left */}

                    <div className="lg:col-span-2 space-y-7">
                        {/* Company Details */}

                        <div className="bg-white rounded-3xl shadow-lg p-7">

                            <h2 className="text-xl font-bold mb-6">
                                Company Details
                            </h2>

                            <div className="grid md:grid-cols-2 gap-5">

                                {/* Company Name */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        Company Name
                                    </label>

                                    <div className="relative">

                                        <FaBuilding className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            type="text"
                                            value={company.companyName}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                                {/* Company Email */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        Company Email
                                    </label>

                                    <div className="relative">

                                        <FaEnvelope className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            type="text"
                                            value={company.email}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                                {/* Phone */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        Company Phone
                                    </label>

                                    <div className="relative">

                                        <FaPhoneAlt className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            type="text"
                                            value={company.phone}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                                {/* Website */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        Website
                                    </label>

                                    <div className="relative">

                                        <FaGoogle className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            type="text"
                                            value={company.website}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                                {/* GST */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        GST Number
                                    </label>

                                    <input
                                        type="text"
                                        value={company.gst}
                                        readOnly
                                        className="w-full border rounded-xl px-4 py-3 bg-slate-50"
                                    />

                                </div>

                                {/* Address */}

                                <div className="md:col-span-2">

                                    <label className="font-medium block mb-2">
                                        Company Address
                                    </label>

                                    <div className="relative">

                                        <FaMapMarkerAlt className="absolute left-4 top-4 text-indigo-600" />

                                        <textarea
                                            rows={3}
                                            value={company.address}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 pt-3 bg-slate-50 resize-none"
                                        />

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* Customer */}

                        <div className="bg-white rounded-3xl shadow-lg p-7">

                            <h2 className="text-xl font-bold mb-6">

                                Customer Details

                            </h2>

                            <div className="grid md:grid-cols-2 gap-5">

                                <div>

                                    <label className="font-medium block mb-2">

                                        Company

                                    </label>

                                    <div className="relative">

                                        <FaBuilding className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            value={customer.company}
                                            readOnly
                                            className="w-full border rounded-xl pl-11 py-3 bg-slate-50"
                                        />

                                    </div>

                                </div>

                                <div>

                                    <label className="font-medium block mb-2">

                                        Admin

                                    </label>

                                    <input
                                        value={customer.admin}
                                        readOnly
                                        className="w-full border rounded-xl px-4 py-3 bg-slate-50"
                                    />

                                </div>

                                <div>

                                    <label className="font-medium block mb-2">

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

                                    <label className="font-medium block mb-2">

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

                                <div>

                                    <label className="font-medium block mb-2">

                                        GST Number

                                    </label>

                                    <input
                                        value={customer.gst}
                                        readOnly
                                        className="w-full border rounded-xl px-4 py-3 bg-slate-50"
                                    />

                                </div>

                                <div>

                                    <label className="font-medium block mb-2">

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

                            </div>

                        </div>
                        {/* Invoice Details */}

                        <div className="bg-white rounded-3xl shadow-lg p-7">

                            <h2 className="text-xl font-bold mb-6">
                                Invoice Details
                            </h2>

                            <div className="grid md:grid-cols-2 gap-5">

                                {/* Invoice Number */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        Invoice Number
                                    </label>

                                    <div className="relative">

                                        <FaHashtag className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            type="text"
                                            name="invoiceNo"
                                            value={invoice.invoiceNo}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl pl-11 py-3 outline-none focus:border-indigo-500"
                                        />

                                    </div>

                                </div>

                                {/* Invoice Date */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        Invoice Date
                                    </label>

                                    <div className="relative">

                                        <FaCalendarAlt className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            type="date"
                                            name="invoiceDate"
                                            value={invoice.invoiceDate}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl pl-11 py-3 outline-none focus:border-indigo-500"
                                        />

                                    </div>

                                </div>

                                {/* Duration */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        Subscription Duration
                                    </label>

                                    <select
                                        name="duration"
                                        value={invoice.duration}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                    >
                                        <option>1 Month</option>
                                        <option>3 Months</option>
                                        <option>6 Months</option>
                                        <option>1 Year</option>
                                        <option>2 Years</option>
                                    </select>

                                </div>

                                {/* Price */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        Price Per License
                                    </label>

                                    <div className="relative">

                                        <FaMoneyBillWave className="absolute left-4 top-4 text-green-600" />

                                        <input
                                            type="number"
                                            name="price"
                                            value={invoice.price}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl pl-11 py-3 outline-none focus:border-indigo-500"
                                        />

                                    </div>

                                </div>

                                {/* GST */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        GST %
                                    </label>

                                    <div className="relative">

                                        <FaPercent className="absolute left-4 top-4 text-orange-500" />

                                        <select
                                            name="gst"
                                            value={invoice.gst}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl pl-11 py-3 outline-none focus:border-indigo-500"
                                        >
                                            <option value={0}>0%</option>
                                            <option value={5}>5%</option>
                                            <option value={12}>12%</option>
                                            <option value={18}>18%</option>
                                            <option value={28}>28%</option>
                                        </select>

                                    </div>

                                </div>

                                {/* Discount */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        Discount
                                    </label>

                                    <input
                                        type="number"
                                        name="discount"
                                        value={invoice.discount}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                    />

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Billing Summary */}

                    <div>

                        <div className="bg-white rounded-3xl shadow-lg p-7 sticky top-6">

                            <h2 className="text-xl font-bold mb-6">
                                Billing Summary
                            </h2>

                            <div className="space-y-5">

                                <div className="flex justify-between">
                                    <span>Plan</span>
                                    <span className="font-semibold">{customer.plan}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Licenses</span>
                                    <span className="font-semibold">{customer.license}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Price / License</span>
                                    <span className="font-semibold">
                                        ₹ {Number(invoice.price).toLocaleString()}
                                    </span>
                                </div>

                                <hr />

                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span className="font-semibold">
                                        ₹ {totals.subtotal.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span>GST ({invoice.gst}%)</span>
                                    <span className="font-semibold text-green-600">
                                        ₹ {totals.gstAmount.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Discount</span>
                                    <span className="font-semibold text-red-500">
                                        - ₹ {Number(invoice.discount).toLocaleString()}
                                    </span>
                                </div>

                                <hr />

                                <div className="flex justify-between text-xl font-bold">

                                    <span>Grand Total</span>

                                    <span className="text-indigo-600">
                                        ₹ {totals.grandTotal.toLocaleString()}
                                    </span>

                                </div>
                                <div className="mt-8">

                                    <h3 className="text-lg font-bold mb-4">
                                        Invoice Preview
                                    </h3>

                                    <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 bg-slate-50">

                                        <div className="flex justify-between items-center border-b pb-4 mb-4">

                                            <div>

                                                <h2 className="text-2xl font-bold text-indigo-600">
                                                    GOOGLE WORKSPACE
                                                </h2>

                                                <p className="text-gray-500">
                                                    Invoice Generator
                                                </p>

                                            </div>

                                            <div className="text-right">

                                                <h3 className="font-bold text-xl">
                                                    INVOICE
                                                </h3>

                                                <p>
                                                    #{invoice.invoiceNo}
                                                </p>

                                                <p>
                                                    {invoice.invoiceDate}
                                                </p>

                                            </div>

                                        </div>

                                        <div className="space-y-2">

                                            <div className="flex justify-between">

                                                <span>Customer</span>

                                                <span className="font-semibold">
                                                    {customer.company}
                                                </span>

                                            </div>

                                            <div className="flex justify-between">

                                                <span>Plan</span>

                                                <span>
                                                    {customer.plan}
                                                </span>

                                            </div>

                                            <div className="flex justify-between">

                                                <span>Duration</span>

                                                <span>
                                                    {invoice.duration}
                                                </span>

                                            </div>

                                            <div className="flex justify-between">

                                                <span>Licenses</span>

                                                <span>
                                                    {customer.license}
                                                </span>

                                            </div>

                                            <div className="flex justify-between">

                                                <span>Subtotal</span>

                                                <span>
                                                    ₹ {totals.subtotal.toLocaleString()}
                                                </span>

                                            </div>

                                            <div className="flex justify-between">

                                                <span>GST</span>

                                                <span>
                                                    ₹ {totals.gstAmount.toLocaleString()}
                                                </span>

                                            </div>

                                            <div className="flex justify-between">

                                                <span>Discount</span>

                                                <span>
                                                    ₹ {Number(invoice.discount).toLocaleString()}
                                                </span>

                                            </div>

                                            <hr />

                                            <div className="flex justify-between text-xl font-bold">

                                                <span>Total</span>

                                                <span className="text-indigo-600">
                                                    ₹ {totals.grandTotal.toLocaleString()}
                                                </span>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                                {/* Buttons */}

                                <div className="mt-8 flex gap-4">

                                    <button
                                        className="flex-1 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white py-3 rounded-xl font-semibold hover:scale-105 duration-300"
                                        onClick={() => window.print()}
                                    >
                                        🖨 Print Invoice
                                    </button>

                                    <button
                                        className="flex-1 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 duration-300"
                                        onClick={() => alert("PDF Generate Function Later")}
                                    >
                                        📄 Download PDF
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default GenerateInvoice;



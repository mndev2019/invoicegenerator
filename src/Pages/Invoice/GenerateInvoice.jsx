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
    FaDownload,
} from "react-icons/fa";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Baseurl } from "../../API/Baseurl";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import InvoiceTemplate from "../Invoice/InvoiceTemplate";


function GenerateInvoice() {
    const [downloading, setDownloading] = useState(false);
    const invoiceRef = useRef(null);
    const location = useLocation();

    const customer = location.state || {};
    const [generatedInvoiceNo, setGeneratedInvoiceNo] = useState("");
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

    const getCompanySettings = async () => {

        try {

            const response = await axios.get(`${Baseurl}/settings`);

            if (response.data.success) {

                setCompany(response.data.data);

            }

        } catch (error) {

            console.log(error);

        }

    };
    useEffect(() => {

        getCompanySettings();

    }, []);

    const [invoice, setInvoice] = useState({
        invoiceDate: new Date().toISOString().split("T")[0],
        duration: customer?.duration || "1 Year",
        price: 160,
        gst: 18,
        discount: 0,
    });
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
            discount: Number(invoice.discount),
        };

    }, [invoice, customer]);
    if (!customer.companyName) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <h2 className="text-2xl font-semibold text-red-500">
                    No Customer Selected
                </h2>
            </div>
        );
    }


    const handleGenerateInvoice = async () => {

        try {

            const invoiceData = {
                userId: customer._id,
                invoiceDate: invoice.invoiceDate,
                duration: invoice.duration,
                pricePerLicense: Number(invoice.price),
                gst: Number(invoice.gst),
                discount: Number(invoice.discount),
                subtotal: totals.subtotal,
                gstAmount: totals.gstAmount,
                grandTotal: totals.grandTotal,
            };

            const response = await axios.post(

                `${Baseurl}/invoices`,

                invoiceData

            );


            const invoiceNo = response.data.data.invoiceNo;

            // Save generated invoice number
            setGeneratedInvoiceNo(invoiceNo);

            toast.success(response.data.message);

            console.log(response.data);


        }

        catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                "Failed to generate invoice."

            );

        }

    };

    const handlePrint = useReactToPrint({

        contentRef: invoiceRef,

        documentTitle: invoice.invoiceNo,

    });

    const handleDownloadPDF = async () => {
        if (!invoiceRef.current) return;
        setDownloading(true);
        try {
            const dataUrl = await toPng(invoiceRef.current, {
                cacheBust: true,
                pixelRatio: 3,
                backgroundColor: "#fff",
                canvasWidth: invoiceRef.current.scrollWidth,
                canvasHeight: invoiceRef.current.scrollHeight,
                width: invoiceRef.current.scrollWidth,
                height: invoiceRef.current.scrollHeight,
                style: {
                    margin: "0",
                    padding: "0",
                },
            });

            const pdf = new jsPDF("p", "mm", "a4");

            const pageWidth = 210;
            const pageHeight = 297;

            const imgWidth = pageWidth;
            const imgHeight =
                (invoiceRef.current.scrollHeight * imgWidth) /
                invoiceRef.current.scrollWidth;

            let heightLeft = imgHeight;
            let position = 0;

            pdf.addImage(dataUrl, "PNG", 0, position, imgWidth, imgHeight);

            heightLeft -= pageHeight;

            while (heightLeft > 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(dataUrl, "PNG", 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            // pdf.save(`${invoice.invoiceNo}.pdf`);
            pdf.save(`${generatedInvoiceNo || "Invoice"}.pdf`);
        } catch (err) {
            console.log(err);
        }
    };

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

                    <div onClick={handleGenerateInvoice} className="bg-indigo-600 text-white px-5 py-3 rounded-xl flex items-center gap-2 cursor-pointer">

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
                                        value={company.gstNumber}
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
                                            value={customer.companyName}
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
                                        value={customer.adminName}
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
                                        value={customer.gstNumber}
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




                            </div>

                        </div>

                    </div>

                </div>

            </div>
            {/* Invoice Preview */}

            <div className="mt-10">

                <h2 className="text-2xl font-bold mb-6">
                    Invoice Preview
                </h2>

                <div className="flex justify-center bg-white w-full">
                    <InvoiceTemplate
                        ref={invoiceRef}
                        company={company}
                        customer={customer}
                        invoice={invoice}
                        totals={totals}
                        generatedInvoiceNo={generatedInvoiceNo}
                    />
                </div>
                <div className="flex justify-center gap-4 mt-8">

                    <button
                        onClick={handlePrint}
                        className="bg-[#173A8F] text-white px-8 py-3 rounded-lg"
                    >
                        Print Invoice
                    </button>

                    <button
                        disabled={downloading || !generatedInvoiceNo}
                        onClick={handleDownloadPDF}
                        className={`px-5 py-2 rounded-xl flex items-center gap-2
        ${downloading || !generatedInvoiceNo
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-700"
                            } text-white`}
                    >
                        <FaDownload />

                        {downloading ? "Downloading..." : "Download PDF"}
                    </button>

                </div>

            </div>



        </div>

    );
}

export default GenerateInvoice;



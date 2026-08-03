import React, { useEffect, useState } from "react";
import {
    FaBuilding,
    FaEnvelope,
    FaPhoneAlt,
    FaGlobe,
    FaMapMarkerAlt,
    FaFileInvoiceDollar,
    FaUniversity,
    FaHashtag,
    FaMoneyCheckAlt,
    FaSave,
    FaImage,
} from "react-icons/fa";
import axios from "axios";
import { Baseurl } from "../../API/Baseurl";
import { toast } from "react-toastify";


function Settings() {

    const [settings, setSettings] = useState({
        companyName: "",
        email: "",
        phone: "",
        website: "",
        address: "",
        gstNumber: "",
        bankName: "",
        accountNumber: "",
        ifscCode: "",
        companyPan: "",
        invoicePrefix: "INV-",
        currency: "INR",
        gstPercentage: 18,
        footerText: "",
        logo: null,
    });
    const getSettings = async () => {

        try {

            const response = await axios.get(

                `${Baseurl}/settings`

            );

            if (response.data.success) {

                setSettings(response.data.data);

            }

        }

        catch (error) {

            if (error.response?.status === 404) {
                console.log("No settings found");
                return;
            }

            console.log(error);

        }

    };

    useEffect(() => {

        getSettings();

    }, []);


    const handleChange = (e) => {

        setSettings({
            ...settings,
            [e.target.name]: e.target.value,
        });

    };
    const handleSave = async () => {
        try {

            const formData = new FormData();

            formData.append("companyName", settings.companyName);
            formData.append("email", settings.email);
            formData.append("phone", settings.phone);
            formData.append("website", settings.website);
            formData.append("address", settings.address);
            formData.append("gstNumber", settings.gstNumber);
            formData.append("bankName", settings.bankName);
            formData.append("accountNumber", settings.accountNumber);
            formData.append("ifscCode", settings.ifscCode);
            formData.append("companyPan", settings.companyPan);
            formData.append("invoicePrefix", settings.invoicePrefix);
            formData.append("currency", settings.currency);
            formData.append("gstPercentage", settings.gstPercentage);
            formData.append("footerText", settings.footerText);

            if (settings.logo instanceof File) {
                formData.append("logo", settings.logo);
            }

            const response = await axios.post(
                `${Baseurl}/settings`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            toast.success(response.data.message);

            getSettings();

        } catch (error) {

            console.log(error);

            toast.error(error.response?.data?.message || "Something went wrong");

        }
    };

    return (

        <div className="min-h-screen bg-[#f5f7fb] p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}

                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h1 className="text-3xl font-bold text-slate-800">
                            Settings
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Manage Company & Invoice Configuration
                        </p>

                    </div>

                    <button onClick={handleSave} className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 duration-300">

                        <FaSave />

                        Save Settings

                    </button>

                </div>

                <div className="grid lg:grid-cols-3 gap-7">

                    {/* Left Side */}

                    <div className="lg:col-span-2 space-y-7">
                        {/* Company Information */}

                        <div className="bg-white rounded-3xl shadow-lg p-7">

                            <h2 className="text-xl font-bold text-slate-800 mb-6">
                                Company Information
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
                                            name="companyName"
                                            value={settings.companyName}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl pl-11 py-3 outline-none focus:border-indigo-500"
                                        />

                                    </div>

                                </div>

                                {/* Email */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        Company Email
                                    </label>

                                    <div className="relative">

                                        <FaEnvelope className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            type="email"
                                            name="email"
                                            value={settings.email}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl pl-11 py-3 outline-none focus:border-indigo-500"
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
                                            name="phone"
                                            value={settings.phone}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl pl-11 py-3 outline-none focus:border-indigo-500"
                                        />

                                    </div>

                                </div>

                                {/* Website */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        Website
                                    </label>

                                    <div className="relative">

                                        <FaGlobe className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            type="text"
                                            name="website"
                                            value={settings.website}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl pl-11 py-3 outline-none focus:border-indigo-500"
                                        />

                                    </div>

                                </div>

                                {/* GST */}

                                <div>

                                    <label className="font-medium block mb-2">
                                        GST Number
                                    </label>

                                    <div className="relative">

                                        <FaFileInvoiceDollar className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            type="text"
                                            name="gstNumber"
                                            value={settings.gstNumber}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl pl-11 py-3 outline-none focus:border-indigo-500"
                                        />

                                    </div>

                                </div>

                                {/* Address */}

                                <div className="md:col-span-2">

                                    <label className="font-medium block mb-2">
                                        Company Address
                                    </label>

                                    <div className="relative">

                                        <FaMapMarkerAlt className="absolute left-4 top-4 text-indigo-600" />

                                        <textarea
                                            rows={4}
                                            name="address"
                                            value={settings.address}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl pl-11 pt-3 outline-none focus:border-indigo-500 resize-none"
                                        />

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* Company Logo */}

                        <div className="bg-white rounded-3xl shadow-lg p-7">

                            <h2 className="text-xl font-bold mb-6">
                                Company Logo
                            </h2>

                            <div className="border-2 border-dashed border-indigo-300 rounded-2xl p-10 flex flex-col items-center justify-center bg-indigo-50">

                                <FaImage className="text-5xl text-indigo-600 mb-4" />

                                <p className="text-gray-600 mb-5">
                                    Upload your company logo
                                </p>

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        setSettings({

                                            ...settings,

                                            logo: e.target.files[0],

                                        })
                                    }
                                    className="border rounded-xl p-3 bg-white"
                                />

                            </div>

                        </div>
                        {/* Invoice Settings */}

                        <div className="bg-white rounded-3xl shadow-lg p-7">

                            <h2 className="text-xl font-bold mb-6">
                                Invoice Settings
                            </h2>

                            <div className="grid md:grid-cols-2 gap-5">

                                <div>

                                    <label className="font-medium block mb-2">
                                        Invoice Prefix
                                    </label>

                                    <div className="relative">

                                        <FaHashtag className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            type="text"
                                            name="invoicePrefix"
                                            value={settings.invoicePrefix}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl pl-11 py-3 outline-none focus:border-indigo-500"
                                        />

                                    </div>

                                </div>

                                <div>

                                    <label className="font-medium block mb-2">
                                        Next Invoice Number
                                    </label>

                                    <input
                                        type="number"
                                        name="nextInvoice"
                                        value={settings.nextInvoice}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                    />

                                </div>

                            </div>

                        </div>

                        {/* Bank Details */}

                        <div className="bg-white rounded-3xl shadow-lg p-7">

                            <h2 className="text-xl font-bold mb-6">
                                Bank Details
                            </h2>

                            <div className="grid md:grid-cols-2 gap-5">

                                <div>

                                    <label className="font-medium block mb-2">
                                        Bank Name
                                    </label>

                                    <div className="relative">

                                        <FaUniversity className="absolute left-4 top-4 text-indigo-600" />

                                        <input
                                            type="text"
                                            name="bankName"
                                            value={settings.bankName}
                                            onChange={handleChange}
                                            placeholder="Enter bank name"
                                            className="w-full border rounded-xl pl-11 py-3 outline-none focus:border-indigo-500"
                                        />

                                    </div>

                                </div>



                                <div>

                                    <label className="font-medium block mb-2">
                                        Account Number
                                    </label>

                                    <input
                                        type="text"
                                        name="accountNumber"
                                        value={settings.accountNumber}
                                        onChange={handleChange}
                                        placeholder="Enter account number"
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                    />

                                </div>

                                <div>

                                    <label className="font-medium block mb-2">
                                        IFSC Code
                                    </label>

                                    <input
                                        type="text"
                                        name="ifscCode"
                                        value={settings.ifscCode}
                                        onChange={handleChange}
                                        placeholder="Enter IFSC code"
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                    />

                                </div>
                                <div>
                                    <label className="font-medium block mb-2">
                                        Company PAN
                                    </label>

                                    <input
                                        type="text"
                                        name="companyPan"
                                        value={settings.companyPan}
                                        onChange={handleChange}
                                        placeholder="Enter company PAN"
                                        className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500 uppercase"
                                    />
                                </div>



                            </div>

                        </div>

                    </div>

                    {/* Right Side */}

                    <div>

                        <div className="bg-white rounded-3xl shadow-lg p-7 sticky top-6">

                            <h2 className="text-xl font-bold mb-6">
                                Live Preview
                            </h2>

                            <div className="space-y-5">

                                <div className="flex justify-center">
                                    {/* <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center overflow-hidden">

                                        {settings.logo ? (
                                            <img src={settings.logo} className="h-7" />
                                        ) : (
                                            <FaBuilding className="text-5xl text-indigo-600" />
                                        )}

                                    </div> */}
                                    <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center overflow-hidden">

                                        {settings.logo ? (
                                            <img
                                                src={
                                                    settings.logo instanceof File
                                                        ? URL.createObjectURL(settings.logo)
                                                        : settings.logo
                                                }
                                                alt="Company Logo"
                                                className="h-7"
                                            />
                                        ) : (
                                            <FaBuilding className="text-5xl text-indigo-600" />
                                        )}

                                    </div>

                                </div>

                                <div className="text-center">

                                    <h3 className="text-xl font-bold">
                                        {settings.companyName}
                                    </h3>

                                    <p className="text-gray-500 mt-2">
                                        {settings.email}
                                    </p>

                                    <p className="text-gray-500">
                                        {settings.phone}
                                    </p>

                                    <p className="text-gray-500">
                                        {settings.website}
                                    </p>

                                    <p className="text-gray-500 mt-2">
                                        {settings.address}
                                    </p>

                                </div>

                                <hr />

                                <div className="space-y-3">

                                    <div className="flex justify-between">
                                        <span>GST</span>
                                        <span>{settings.gstNumber}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span>Invoice Prefix</span>
                                        <span>{settings.invoicePrefix}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span>Next Invoice</span>
                                        <span>
                                            {settings.invoicePrefix}
                                            {settings.nextInvoice}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span>Bank</span>
                                        <span>{settings.bankName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Account Number</span>
                                        <span>{settings.accountNumber}</span>
                                    </div>
                                     <div className="flex justify-between">
                                        <span>IFSC Code</span>
                                        <span>{settings.ifscCode}</span>
                                    </div>
                                     <div className="flex justify-between">
                                        <span>Company PAN</span>
                                        <span>{settings.companyPan}</span>
                                    </div>
                                  

                                </div>

                                <button
                                    onClick={handleSave}
                                    className="w-full mt-6 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white py-3 rounded-xl font-semibold hover:scale-105 duration-300"
                                >
                                    <FaSave className="inline mr-2" />
                                    Save Settings
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Settings;
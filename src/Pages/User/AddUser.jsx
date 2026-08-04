import React, { useMemo, useState, useEffect } from "react";
import {
    FaUserPlus,
    FaBuilding,
    FaUser,
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaGoogle,
    FaHashtag,
    FaPercent,
    FaUndo,
} from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { Baseurl } from "../../API/Baseurl";

function AddUser() {
    const navigate = useNavigate("");
    const location = useLocation();
    const editData = location.state?.editData;
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        companyName: "",
        adminName: "",
        email: "",
        phone: "",
        address: "",
        gstNumber: "",

        plan: "Business Starter",
        license: 1,
        duration: "1 Year",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };



    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            let response;

            if (editData) {

                // Update User
                response = await axios.put(

                    `${Baseurl}/user/${editData._id}`,

                    form

                );

            } else {

                // Create User
                response = await axios.post(

                    `${Baseurl}/user`,

                    form

                );

            }

            toast.success(response.data.message);

            resetForm();

            navigate("/users");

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

    const resetForm = () => {
        setForm({
            companyName: "",
            adminName: "",
            email: "",
            phone: "",
            address: "",
            gstNo: "",

            plan: "Business Starter",
            licenses: 1,
            duration: "1 Year",
        });
    };

    useEffect(() => {

        if (editData) {

            setForm({

                companyName: editData.companyName || "",

                adminName: editData.adminName || "",

                email: editData.email || "",

                phone: editData.phone || "",

                address: editData.address || "",

                gstNumber: editData.gstNumber || "",

                plan: editData.plan || "Business Starter",

                license: editData.license || 1,

                duration: editData.duration || "1 Year",

            });

        }

    }, [editData]);

    return (
        <div className="min-h-screen bg-slate-100 p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}

                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h1 className="text-3xl font-bold text-slate-800">
                            {editData ? "Edit Customer" : "Add New Customer"}
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Create Google Workspace Customer
                        </p>

                    </div>

                    <button
                        onClick={() => navigate('/users')}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl text-white bg-gradient-to-r from-indigo-600 to-cyan-500 shadow-lg hover:scale-105 duration-300"
                    >
                        <FaUserPlus />
                        View Customer
                    </button>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="grid lg:grid-cols-2 gap-7">

                        {/* Left */}

                        <div className="lg:col-span-2 space-y-7">

                            {/* Company */}

                            <div className="bg-white rounded-3xl shadow-lg p-7">

                                <h2 className="text-xl font-bold mb-6">
                                    Company Information
                                </h2>

                                <div className="grid md:grid-cols-2 gap-5">

                                    <div>

                                        <label className="font-medium mb-2 block">
                                            Company Name
                                        </label>

                                        <div className="relative">

                                            <FaBuilding className="absolute top-4 left-4 text-indigo-500" />

                                            <input
                                                name="companyName"
                                                value={form.companyName}
                                                onChange={handleChange}
                                                className="w-full border rounded-xl pl-11 pr-4 py-3 outline-none focus:border-indigo-500"
                                                placeholder="Company Name"
                                            />

                                        </div>

                                    </div>

                                    <div>

                                        <label className="font-medium mb-2 block">
                                            Admin Name
                                        </label>

                                        <div className="relative">

                                            <FaUser className="absolute top-4 left-4 text-indigo-500" />

                                            <input
                                                name="adminName"
                                                value={form.adminName}
                                                onChange={handleChange}
                                                className="w-full border rounded-xl pl-11 pr-4 py-3 outline-none focus:border-indigo-500"
                                                placeholder="Admin Name"
                                            />

                                        </div>

                                    </div>

                                    <div>

                                        <label className="font-medium mb-2 block">
                                            Email
                                        </label>

                                        <div className="relative">

                                            <FaEnvelope className="absolute top-4 left-4 text-indigo-500" />

                                            <input
                                                name="email"
                                                type="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                className="w-full border rounded-xl pl-11 pr-4 py-3 outline-none focus:border-indigo-500"
                                                placeholder="Email Address"
                                            />

                                        </div>

                                    </div>

                                    <div>

                                        <label className="font-medium mb-2 block">
                                            Phone
                                        </label>

                                        <div className="relative">

                                            <FaPhoneAlt className="absolute top-4 left-4 text-indigo-500" />

                                            <input
                                                name="phone"
                                                value={form.phone}
                                                onChange={handleChange}
                                                className="w-full border rounded-xl pl-11 pr-4 py-3 outline-none focus:border-indigo-500"
                                                placeholder="Phone Number"
                                            />

                                        </div>

                                    </div>

                                    <div>

                                        <label className="font-medium mb-2 block">
                                            GST Number
                                        </label>

                                        <div className="relative">

                                            <FaHashtag className="absolute top-4 left-4 text-indigo-500" />

                                            <input
                                                name="gstNumber"
                                                value={form.gstNumber}
                                                onChange={handleChange}
                                                className="w-full border rounded-xl pl-11 pr-4 py-3 outline-none focus:border-indigo-500"
                                                placeholder="GST Number"
                                            />

                                        </div>

                                    </div>

                                    <div>

                                        <label className="font-medium mb-2 block">
                                            Address
                                        </label>

                                        <div className="relative">

                                            <FaMapMarkerAlt className="absolute top-4 left-4 text-indigo-500" />

                                            <input
                                                name="address"
                                                value={form.address}
                                                onChange={handleChange}
                                                className="w-full border rounded-xl pl-11 pr-4 py-3 outline-none focus:border-indigo-500"
                                                placeholder="Company Address"
                                            />

                                        </div>

                                    </div>
                                </div>
                            </div>

                            {/* Subscription Details */}

                            <div className="bg-white rounded-3xl shadow-lg p-7">

                                <h2 className="text-xl font-bold mb-6">
                                    Subscription Details
                                </h2>

                                <div className="grid md:grid-cols-2 gap-5">

                                    {/* Plan */}

                                    <div>

                                        <label className="font-medium block mb-2">
                                            Google Workspace Plan
                                        </label>

                                        <div className="relative">

                                            <FaGoogle className="absolute left-4 top-4 text-indigo-600" />

                                            <select
                                                name="plan"
                                                value={form.plan}
                                                onChange={handleChange}
                                                className="w-full border rounded-xl pl-11 pr-4 py-3 outline-none focus:border-indigo-500"
                                            >
                                                <option>Business Starter</option>
                                                <option>Business Standard</option>
                                                <option>Business Plus</option>
                                                <option>Enterprise Starter</option>
                                                 <option>Enterprise Standard</option>
                                                  <option>Enterprise Plus</option>
                                            </select>

                                        </div>

                                    </div>

                                    {/* License */}

                                    <div>

                                        <label className="font-medium block mb-2">
                                            Licenses
                                        </label>

                                        <input
                                            type="number"
                                            min="1"
                                            name="license"
                                            value={form.license}
                                            onChange={handleChange}
                                            className="w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
                                        />

                                    </div>

                                    <div>
                                        <label className="font-medium block mb-2">
                                            Subscription Duration
                                        </label>

                                        <select
                                            name="duration"
                                            value={form.duration}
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
                                    <div className="flex gap-4 pt-6">

                                        <button
                                            type="button"
                                            onClick={resetForm}
                                            className="px-6 py-3 border rounded-xl"
                                        >
                                            <FaUndo className="inline mr-2" />
                                            Reset
                                        </button>

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="flex items-center gap-2 px-6 py-3 rounded-xl text-white bg-gradient-to-r from-indigo-600 to-cyan-500 shadow-lg hover:scale-105 duration-300 disabled:opacity-50"
                                        >
                                            <FaUserPlus />

                                            {loading
                                                ? editData
                                                    ? "Updating..."
                                                    : "Creating..."
                                                : editData
                                                    ? "Update Customer"
                                                    : "Create Customer"}

                                        </button>

                                    </div>

                                </div>

                            </div>
                        </div>



                    </div>

                </form>

            </div>

        </div>
    );
}

export default AddUser;
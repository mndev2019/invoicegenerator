import React, { useEffect, useState } from "react";
import {
    FaFileInvoiceDollar,
    FaPrint,
    FaDownload,
} from "react-icons/fa";


import axios from "axios";
import { toast } from "react-toastify";
import { Baseurl } from "../../API/Baseurl";
import { useRef } from "react";
import { useParams } from "react-router-dom";
import { useReactToPrint } from "react-to-print";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import InvoiceTemplate from "../Invoice/InvoiceTemplate";

function ViewInvoice() {

    const { id } = useParams();
    const invoiceRef = useRef(null);


    const [downloading, setDownloading] = useState(false);
    const [loading, setLoading] = useState(true);

    const [invoice, setInvoice] = useState(null);

    const [company, setCompany] = useState({
        companyName: "",
        email: "",
        phone: "",
        website: "",
        address: "",
        gstNumber: "",
        gstPercentage: "",
        logo: "",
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
            toast.error("Failed to load company details");
        }
    };

    useEffect(() => {
        getCompanySettings();
    }, []);
    const getInvoice = async () => {

        try {

            setLoading(true);

            const response = await axios.get(

                `${Baseurl}/invoices/${id}`

            );

            setInvoice(response.data.data);

        }

        catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                "Failed to load invoice."

            );

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        getInvoice();

    }, []);

    const handlePrint = useReactToPrint({

        contentRef: invoiceRef,

        documentTitle: invoice?.invoiceNo,

    });

  const handleDownloadPDF = async () => {
    if (!invoiceRef.current) return;

    try {
        setDownloading(true);

        const dataUrl = await toPng(invoiceRef.current, {
            cacheBust: true,
            pixelRatio: 3,
            backgroundColor: "#fff",
            canvasWidth: invoiceRef.current.scrollWidth,
            canvasHeight: invoiceRef.current.scrollHeight,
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

        pdf.save(`${invoice.invoiceNo}.pdf`);

        setDownloading(false);

    } catch (err) {
        console.log(err);
        setDownloading(false);
    }
};




    if (loading) {

        return (

            <div className="flex items-center justify-center min-h-screen">

                <h2 className="text-xl font-semibold">

                    Loading Invoice...

                </h2>

            </div>

        );

    }

    if (!invoice) {

        return (

            <div className="flex items-center justify-center min-h-screen">

                <h2 className="text-2xl font-semibold text-red-500">

                    Invoice Not Found

                </h2>

            </div>

        );

    }
    const totals = {
        subtotal: invoice?.subtotal || 0,
        gstAmount: invoice?.gstAmount || 0,
        grandTotal: invoice?.grandTotal || 0,
        discount: invoice?.discount || 0,
    };

    return (

        <div


            className="min-h-screen bg-slate-100 p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}

                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h1 className="text-3xl font-bold text-slate-800">

                            View Invoice

                        </h1>

                        <p className="text-gray-500 mt-1">

                            Google Workspace Invoice Details

                        </p>

                    </div>

                    <div className="bg-indigo-600 text-white px-5 py-3 rounded-xl flex items-center gap-2">

                        <FaFileInvoiceDollar />

                        Invoice #{invoice.invoiceNo}

                    </div>

                </div>

                <div className="flex justify-end gap-4 mb-6">

                    <button
                        onClick={handlePrint}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-indigo-700"
                    >
                        <FaPrint />
                        Print
                    </button>

                    <button
                        onClick={handleDownloadPDF}
                        disabled={downloading}
                        className={`px-6 py-3 rounded-xl flex items-center gap-2 cursor-pointer
                        ${downloading
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-green-600 hover:bg-green-700"
                            } text-white`}
                    >
                        <FaDownload />

                        {downloading ? "Downloading..." : "Download PDF"}
                    </button>

                </div>

                <div className="bg-white rounded-3xl shadow-lg p-6 flex justify-center">

                    <InvoiceTemplate
                        ref={invoiceRef}
                        company={company}
                        customer={invoice.userId}
                        invoice={invoice}
                        totals={totals}
                        generatedInvoiceNo={invoice.invoiceNo}
                    />

                </div>

            </div>

        </div>

    );


}

export default ViewInvoice;
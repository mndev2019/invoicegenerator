import React, { forwardRef } from "react";
import {
  FaBuilding,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { MdReceiptLong } from "react-icons/md";

const InvoiceTemplate = forwardRef(
  ({ company, customer, invoice, totals, generatedInvoiceNo }, ref) => {
    return (
      <div className="bg-white p-0 m-0">
        <div
          ref={ref}
          className=" bg-white overflow-hidden"
          style={{
            width: "794px",
            minWidth: "794px",
            margin: 0,
            padding: 0,
            boxSizing: "border-box",
          }}
        >

          {/* ================= Header ================= */}

          <div className="bg-gray-200 text-white px-10 py-8 flex justify-between">

            <div>
              <h1 className="text-5xl font-light tracking-wide">
                <img
                  src={company.logo}
                  alt="Logo"
                  className="h-20"
                />
              </h1>
            </div>

            <div className="text-right">

              <h2 className="text-2xl font-bold text-[#173A8F]">
                {company?.companyName}
              </h2>
              <p className="text-sm text-[#173A8F]">
                {company?.email}
              </p>

              <p className="text-sm text-[#173A8F]">
                {company?.phone}
              </p>
              <p className="text-sm text-[#173A8F]">
                {company?.website}
              </p>
              <p className="text-sm text-[#173A8F]">
                {company?.gstNumber}
              </p>
              <p className="text-sm mt-2 text-[#173A8F]">
                {company?.address}
              </p>

            </div>

          </div>

          {/* Balance */}

          <div className="bg-slate-100 py-3 px-10 flex justify-end">

            <h2 className="font-semibold text-xl">
              BALANCE DUE
              <span className="ml-2 text-[#173A8F]">
                ₹ {totals.grandTotal}
              </span>
            </h2>

          </div>

          {/* ================= Customer ================= */}

          <div className="grid grid-cols-2 gap-10 px-10 py-10">

            <div>

              <h2 className="text-2xl font-bold mb-4">
                {customer.companyName}
              </h2>

              <div className="space-y-2 text-gray-700">

                <p className="flex items-center gap-2">
                  <FaBuilding />
                  {customer.adminName}
                </p>

                <p className="flex items-center gap-2">
                  <FaEnvelope />
                  {customer.email}
                </p>

                <p className="flex items-center gap-2">
                  <FaPhoneAlt />
                  {customer.phone}
                </p>

                <p className="flex items-center gap-2">
                  <FaMapMarkerAlt />
                  {customer.address}
                </p>
                <p className="flex items-center gap-2">
                  <MdReceiptLong />
                  {customer.gstNumber}
                </p>

              </div>

            </div>

            <div>

              <table className="w-full">

                <tbody className="text-gray-700">

                  <tr>

                    <td className="py-2 font-semibold">
                      Invoice No
                    </td>
                    <td className="py-2 text-right">
                      {generatedInvoiceNo || "Will be generated"}
                    </td>
                  </tr>

                  <tr>

                    <td className="py-2 font-semibold">
                      Invoice Date
                    </td>

                    <td className="py-2 text-right">
                      {new Date(invoice.invoiceDate).toLocaleDateString("en-GB")}
                    </td>

                  </tr>

                  <tr>

                    {/* <td className="py-2 font-semibold">
                      Due Date
                    </td> */}

                    {/* <td className="py-2 text-right">
                      {customer.expiryDate
                        ? new Date(customer.expiryDate).toLocaleDateString("en-IN")
                        : "-"}
                    </td> */}

                  </tr>

                  <tr>

                    <td className="py-2 font-semibold">
                      Payment
                    </td>

                    <td className="py-2 text-right text-green-600 font-bold">
                      {/* {invoice.status || "Paid"} */}
                      Paid
                    </td>

                  </tr>

                </tbody>

              </table>

            </div>

          </div>
          {/* ================= Subscription Table ================= */}

          <div className="px-10">

            <table className="w-full border border-slate-300">

              <thead>

                <tr className="bg-[#173A8F] text-white">

                  <th className="py-3 border text-left px-4">
                    #
                  </th>



                  <th className="py-3 border text-center">
                    Plan
                  </th>

                  <th className="py-3 border text-center">
                    License
                  </th>

                  <th className="py-3 border text-center">
                    Duration
                  </th>

                  <th className="py-3 border text-right px-4">
                    Price
                  </th>

                  <th className="py-3 border text-right px-4">
                    Amount
                  </th>

                </tr>

              </thead>

              <tbody>

                <tr className="hover:bg-slate-50">

                  <td className="border px-4 py-4">
                    1
                  </td>



                  <td className="border text-center">

                    {customer.plan}

                  </td>

                  <td className="border text-center">

                    {customer.license}

                  </td>

                  <td className="border text-center">

                    {invoice.duration}

                  </td>

                  <td className="border text-right px-4">

                    ₹  {invoice.pricePerLicense || invoice.price}

                  </td>

                  <td className="border text-right px-4 font-semibold">
                    ₹ {(customer.license * Number(invoice.pricePerLicense || invoice.price)).toLocaleString()}

                  </td>

                </tr>

              </tbody>

            </table>

          </div>

          {/* ================= Total Section ================= */}

          <div className="px-10 py-8 flex justify-end">

            <div className="w-[380px]">

              <table className="w-full">

                <tbody>

                  <tr>

                    <td className="py-3 font-medium">
                      Sub Total
                    </td>

                    <td className="text-right">
                      ₹ {totals.subtotal}
                    </td>

                  </tr>

                  <tr>

                    <td className="py-3 font-medium">
                      GST ({company?.gstPercentage}%)
                    </td>

                    <td className="text-right">
                      ₹ {totals.gstAmount}
                    </td>

                  </tr>

                  <tr>

                    <td className="py-3 font-medium">
                      Discount
                    </td>

                    <td className="text-right text-red-600">
                      - ₹ {totals.discount}
                    </td>

                  </tr>

                  <tr className="border-t-2">

                    <td className="py-4 text-xl font-bold">
                      Grand Total
                    </td>

                    <td className="text-right text-2xl font-bold text-[#173A8F]">
                      ₹ {totals.grandTotal}
                    </td>

                  </tr>

                </tbody>

              </table>

            </div>

          </div>
          {/* ================= Bank Details ================= */}

          <div className="px-10 pb-8">

            <div className="border border-slate-300 rounded-lg p-6 bg-slate-50">

              <h2 className="text-xl font-bold text-[#173A8F] mb-4">
                Bank Details
              </h2>

              <div className="grid grid-cols-2 gap-x-10 gap-y-3 text-gray-700">

                <div className="flex justify-between">
                  <span className="font-semibold">Bank Name:</span>
                  <span>{company?.bankName || "-"}</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-semibold">Account Number:</span>
                  <span>{company?.accountNumber || "-"}</span>
                </div>



                <div className="flex justify-between">
                  <span className="font-semibold">IFSC Code:</span>
                  <span>{company?.ifscCode || "-"}</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-semibold">Company PAN:</span>
                  <span>{company?.companyPan || "-"}</span>
                </div>



              </div>

            </div>

          </div>
          {/* ================= Terms & Conditions ================= */}

          <div className="px-10 pb-10">

            <div className="border border-slate-300 rounded-lg p-6 bg-slate-50">

              <h2 className="text-xl font-bold text-[#173A8F] mb-4">
                Terms & Conditions
              </h2>

              <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-7">
                <li>Subscription will be activated after successful payment confirmation.</li>
                <li>Payment once made is non-refundable.</li>
                <li>A 2% TDS (Tax Deducted at Source) shall be deducted by the customer, wherever applicable.</li>
                <li>Ramot IT Services will receive the corresponding TDS Certificate from the customer.</li>
              </ul>
            </div>
          </div>

          {/* ================= Footer ================= */}

          <div className="border-t border-slate-300 px-10 py-8">

            <div className="flex justify-between items-end">

              {/* Left */}

              <div>

                <h3 className="text-lg font-semibold text-[#173A8F]">
                  Thank You!
                </h3>

                <p className="text-gray-600 mt-2">
                  Thank you for choosing our services.
                </p>

                <p className="text-gray-600">
                  We appreciate your business.
                </p>

              </div>

              {/* Right */}

              <div className="text-center">

                <div className="h-16"></div>

                <div className="border-t border-gray-500 w-56"></div>

                <p className="mt-2 font-semibold">
                  Authorized Signature
                </p>

              </div>

            </div>

          </div>

        </div>



      </div>
    );

  }
);

export default InvoiceTemplate;
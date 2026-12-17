import React from 'react';
import { useLoaderData, useNavigate, Link } from 'react-router';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL;

const UpdateCashbookData = () => {
    const loadedData = useLoaderData();
    const navigate = useNavigate();
    const handleEdit = (event) => {
        event.preventDefault();

        const form = new FormData(event.currentTarget);
        const year = form.get("year");
        const monthName = form.get("monthName");
        const taxReceiveDate = form.get("taxReceiveDate");
        const taxCollectorId = form.get("taxCollectorId");
        const taxCollectorName = form.get("taxCollectorName");
        const taxReceiptNo = form.get("taxReceiptNo");
        const receivedTaxAmount = form.get("receivedTaxAmount");
        const sourceOfTax = form.get("sourceOfTax");
        const billPaymentDate = form.get("billPaymentDate");
        const billReceivedPerson = form.get("billReceivedPerson");
        const billAmount = form.get("billAmount");
        const paymentVoucherNo = form.get("paymentVoucherNo");
        const detailsOfExpense = form.get("detailsOfExpense");
        const chequeNo = form.get("chequeNo");
        const chequeAmount = form.get("chequeAmount");
        const comments = form.get("comments");

        const updateInfo = {
            year,
            monthName,
            taxReceiveDate,
            taxCollectorId,
            taxCollectorName,
            taxReceiptNo,
            receivedTaxAmount,
            sourceOfTax,
            billPaymentDate,
            billReceivedPerson,
            billAmount,
            paymentVoucherNo,
            detailsOfExpense,
            chequeNo,
            chequeAmount,
            comments,
        };
        fetch(`${API_URL}/cashbook/${loadedData._id}`, {
            method: "PUT",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(updateInfo),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.modifiedCount) {
                    toast.success("আপডেট সাকসেসফুল", {
                        position: "top-right",
                    });
                    navigate("/dashboard/loadCashBook");
                }
            });
    };

    return (
        <div>
            <div className="my-5 mx-2 mt-20">
                <div className="flex justify-center justify-items-center">
                    <h1 className="text-3xl font-bold text-center mb-10">
                        ক্যাশবুকের তথ্য সংশোধন করুন :
                    </h1>
                    &nbsp;&nbsp;&nbsp;
                    <Link to="/dashboard">
                        <button
                            className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white 
  py-2 px-4 border border-blue-500 hover:border-transparent rounded-tl-md rounded-br-md"
                        >
                            ড্যাশবোর্ড
                        </button>
                    </Link>
                </div>
                <form onSubmit={handleEdit} className="w-full ">

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="year"
                            >
                                বছর:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="year"
                                type="text"
                                name="year"
                                readOnly={true}
                                defaultValue={loadedData.year}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="monthName"
                            >
                                মাস:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="monthName"
                                type="text"
                                name="monthName"
                                readOnly={true}
                                defaultValue={loadedData.monthName}
                            />
                        </div>
                    </div>
                    
                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="taxReceiveDate"
                            >
                                প্রাপ্তির তারিখ:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="taxReceiveDate"
                                type="text"
                                name="taxReceiveDate"
                                defaultValue={loadedData.taxReceiveDate}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="taxCollectorId"
                            >
                                আদায়কারীর আইডি:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="taxCollectorId"
                                type="text"
                                name="taxCollectorId"
                                defaultValue={loadedData.taxCollectorId}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="taxCollectorName"
                            >
                                যাহার নিকট হইতে গৃহীত:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
                              leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="taxCollectorName"
                                type="text"
                                name="taxCollectorName"
                                defaultValue={loadedData.taxCollectorName}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="taxReceiptNo"
                            >
                                প্রাপ্তি রশিদ বইয়ের রশিদ নং:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="taxReceiptNo"
                                type="text"
                                name="taxReceiptNo"
                                defaultValue={loadedData.taxReceiptNo}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="receivedTaxAmount"
                            >
                                গৃহীত অর্থ (টাকা):
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2
                                  border-gray-200 rounded-none w-full py-2 px-4
                                  text-gray-700 leading-tight focus:outline-none
                                  focus:bg-white focus:border-purple-500"
                                id="receivedTaxAmount"
                                type="text"
                                name="receivedTaxAmount"
                                defaultValue={loadedData.receivedTaxAmount}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="sourceOfTax"
                            >
                                হিসাবের খাত:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="sourceOfTax"
                                type="text"
                                name="sourceOfTax"
                                defaultValue={loadedData.sourceOfTax}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="billPaymentDate"
                            >
                                প্রদানের তারিখ:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="billPaymentDate"
                                type="text"
                                name="billPaymentDate"
                                defaultValue={loadedData.billPaymentDate}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="billReceivedPerson"
                            >
                                যাহাকে প্রদত্ত:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="billReceivedPerson"
                                type="text"
                                name="billReceivedPerson"
                                defaultValue={loadedData.billReceivedPerson}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="billAmount"
                            >
                                ভাউচার নং:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
                              leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="billAmount"
                                type="text"
                                name="billAmount"
                                defaultValue={loadedData.billAmount}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="paymentVoucherNo"
                            >
                                প্রতি ভাউচারে অর্থের পরিমাণ (টাকা):
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="paymentVoucherNo"
                                type="text"
                                name="paymentVoucherNo"
                                defaultValue={loadedData.paymentVoucherNo}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="detailsOfExpense"
                            >
                                প্রদানের বিবরণ (খাত ভিত্তিক):
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2
                                  border-gray-200 rounded-none w-full py-2 px-4
                                  text-gray-700 leading-tight focus:outline-none
                                  focus:bg-white focus:border-purple-500"
                                id="detailsOfExpense"
                                type="text"
                                name="detailsOfExpense"
                                defaultValue={loadedData.detailsOfExpense}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="chequeNo"
                            >
                                চেক নং:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="chequeNo"
                                type="text"
                                name="chequeNo"
                                defaultValue={loadedData.chequeNo}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="chequeAmount"
                            >
                                ব্যাংক হইতে উত্তোলনকৃত মোট অর্থের পরিমাণ:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="chequeAmount"
                                type="text"
                                name="chequeAmount"
                                defaultValue={loadedData.chequeAmount}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="comments"
                            >
                                ব্যাংক হইতে উত্তোলনকৃত মোট অর্থের পরিমাণ:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="comments"
                                type="text"
                                name="comments"
                                defaultValue={loadedData.comments}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center">
                        <div className="md:w-1/3"></div>
                        <div className="md:w-2/3">
                            <button
                                className="shadow bg-purple-500 hover:bg-purple-400 
                                            focus:shadow-outline focus:outline-none
                                          text-white font-bold py-2 px-4 rounded-none"
                                type="submit"
                            >
                                সংশোধন করুন
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateCashbookData;
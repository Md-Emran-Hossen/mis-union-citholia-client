import React from 'react';
import { useLoaderData, useNavigate, Link } from 'react-router';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL;

const UpdateMonthlyIncome = () => {
   const loadedData = useLoaderData();
    const navigate = useNavigate();
    const handleEdit = (event) => {
        event.preventDefault();

        const form = new FormData(event.currentTarget);
        const year = form.get("year");
        const monthName = form.get("monthName");
        const receiveDate = form.get("receiveDate");
        const taxCollectorId = form.get("taxCollectorId");
        const incomeFromWhom = form.get("incomeFromWhom");
        const receiptNo = form.get("receiptNo");
        const receivedAmount = form.get("receivedAmount");
        const sourceOfIncome = form.get("sourceOfIncome");
       
        const updateInfo = { 
                                year,
                                monthName,
                                receiveDate,
                                taxCollectorId,
                                incomeFromWhom, 
                                receiptNo, 
                                receivedAmount, 
                                sourceOfIncome,
                             };
        fetch(`${API_URL}/income/${loadedData._id}`, {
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
                    navigate("/dashboard/loadMonthlyIncome");
                }
            });
    };

    return (
        <div>
            <div className="my-5 mx-2 mt-20">
                <div className="flex justify-center justify-items-center">
                    <h1 className="text-3xl font-bold text-center mb-10">
                        আয়ের তথ্য সংশোধন করুন :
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
                                htmlFor="receiveDate"
                            >
                                প্রাপ্তির তারিখ:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="receiveDate"
                                type="text"
                                name="receiveDate"
                                defaultValue={loadedData.receiveDate}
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
                                htmlFor="incomeFromWhom"
                            >
                                যাহার নিকট হইতে গৃহীত:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
                              leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="incomeFromWhom"
                                type="text"
                                name="incomeFromWhom"
                                defaultValue={loadedData.incomeFromWhom}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="receiptNo"
                            >
                                প্রাপ্তি রশিদ বইয়ের রশিদ নং:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="receiptNo"
                                type="text"
                                name="receiptNo"
                                defaultValue={loadedData.receiptNo}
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
                                htmlFor="sourceOfIncome"
                            >
                                হিসাবের খাত:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="sourceOfIncome"
                                type="text"
                                name="sourceOfIncome"
                                defaultValue={loadedData.sourceOfIncome}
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

export default UpdateMonthlyIncome;
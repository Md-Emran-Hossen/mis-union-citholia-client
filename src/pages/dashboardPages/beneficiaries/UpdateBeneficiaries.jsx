import React from 'react';
import { useLoaderData, useNavigate, Link } from 'react-router';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL;

const UpdateBeneficiaries = () => {
    const loadedData = useLoaderData();
    const navigate = useNavigate();
    const handleEdit = (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const beneficiaryName = form.get("beneficiaryName");
        const fatherName = form.get("fatherName");
        const motherName = form.get("motherName");
        const gender = form.get("gender");
        const spouse = form.get("spouse");
        const holdingNo = form.get("holdingNo");
        const ward = form.get("ward");
        const village = form.get("village");
        const identificationNumber = form.get("identificationNumber");
        const dob = form.get("dob");
        const mobileNo = form.get("mobileNo");
        const benefitsName = form.get("benefitsName");
        const fiscalYear = form.get("fiscalYear");
       
        const updateInfo = { 
                                beneficiaryName,
                                fatherName,
                                motherName,
                                gender,
                                spouse, 
                                holdingNo, 
                                ward, 
                                village,
                                identificationNumber,
                                dob,
                                mobileNo,
                                benefitsName,
                                fiscalYear,
                             };
                            //  `${API_URL}/beneficiary/${params.id}`
        fetch(`${API_URL}/beneficiary/${loadedData._id}`, {
            method: "PUT",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(updateInfo),
        })
            .then((res) => res.json())
            .then((data) => {
                // console.log("Updated Data Found", data);
                if (data.modifiedCount) {
                    toast.success("আপডেট সাকসেসফুল", {
                        position: "top-right",
                    });
                    navigate("/dashboard/loadBeneficiaries");
                }
            });
    };

    return (
        <div>
            <div className="my-5 mx-2 mt-20">
                <div className="flex justify-center justify-items-center">
                    <h1 className="text-3xl font-bold text-center mb-10">
                        উপকারভোগীর তথ্য সংশোধন করুন :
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
                                htmlFor="beneficiaryName"
                            >
                                উপকারভোগীর নাম:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="beneficiaryName"
                                type="text"
                                name="beneficiaryName"
                                defaultValue={loadedData.beneficiaryName}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="fatherName"
                            >
                                পিতার নাম:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="fatherName"
                                type="text"
                                name="fatherName"
                                defaultValue={loadedData.fatherName}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="motherName"
                            >
                                মাতার নাম:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="motherName"
                                type="text"
                                name="motherName"
                                defaultValue={loadedData.motherName}
                            />
                    </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="gender"
                            >
                                লিঙ্গ:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="gender"
                                type="text"
                                name="gender"
                                defaultValue={loadedData.gender}
                            />
                        </div>
                    </div>
                    
                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="spouse"
                            >
                                স্বামী/ স্ত্রী:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
                              leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="spouse"
                                type="text"
                                name="spouse"
                                defaultValue={loadedData.spouse}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="holdingNo"
                            >
                                হোল্ডিং নম্বর:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <textarea
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="holdingNo"
                                type="text"
                                name="holdingNo"
                                defaultValue={loadedData.holdingNo}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="ward"
                            >
                                ওয়ার্ড নম্বর:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2
                                  border-gray-200 rounded-none w-full py-2 px-4
                                  text-gray-700 leading-tight focus:outline-none
                                  focus:bg-white focus:border-purple-500"
                                id="ward"
                                type="text"
                                name="ward"
                                defaultValue={loadedData.ward}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="village"
                            >
                                গ্রামের নাম:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <textarea
                                className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
      leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                id="village"
                                type="text"
                                name="village"
                                rows={2}
                                defaultValue={loadedData.village}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="identificationNumber"
                            >
                                জন্মনিবন্ধন/ এনআইডি:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <textarea
                                className="bg-gray-200 appearance-none border-2
                                  border-gray-200 rounded-none w-full py-2 px-4
                                  text-gray-700 leading-tight focus:outline-none
                                  focus:bg-white focus:border-purple-500"
                                id="identificationNumber"
                                type="text"
                                name="identificationNumber"
                                rows={2}
                                defaultValue={loadedData.identificationNumber}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="dob"
                            >
                                জন্মতারিখ:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2
                                  border-gray-200 rounded-none w-full py-2 px-4
                                  text-gray-700 leading-tight focus:outline-none
                                  focus:bg-white focus:border-purple-500"
                                id="dob"
                                type="text"
                                name="dob"
                                defaultValue={loadedData.dob}
                            />
                        </div>
                    </div>

                    <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="mobileNo"
                            >
                                মোবাইল নম্বর:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2
                                  border-gray-200 rounded-none w-full py-2 px-4
                                  text-gray-700 leading-tight focus:outline-none
                                  focus:bg-white focus:border-purple-500"
                                id="mobileNo"
                                type="text"
                                name="mobileNo"
                                defaultValue={loadedData.mobileNo}
                            />
                        </div>
                    </div>


                     <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="benefitsName"
                            >
                                উপকারের নাম:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2
                                  border-gray-200 rounded-none w-full py-2 px-4
                                  text-gray-700 leading-tight focus:outline-none
                                  focus:bg-white focus:border-purple-500"
                                id="benefitsName"
                                type="text"
                                name="benefitsName"
                                readOnly={true}
                                defaultValue={loadedData.benefitsName}
                            />
                        </div>
                    </div>

                     <div className="md:flex md:items-center mb-6">
                        <div className="md:w-1/3">
                            <label
                                className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                htmlFor="fiscalYear"
                            >
                                অর্থবছর:
                            </label>
                        </div>
                        <div className="md:w-1/3">
                            <input
                                className="bg-gray-200 appearance-none border-2
                                  border-gray-200 rounded-none w-full py-2 px-4
                                  text-gray-700 leading-tight focus:outline-none
                                  focus:bg-white focus:border-purple-500"
                                id="fiscalYear"
                                type="text"
                                name="fiscalYear"
                                readOnly={true}
                                defaultValue={loadedData.fiscalYear}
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

export default UpdateBeneficiaries;
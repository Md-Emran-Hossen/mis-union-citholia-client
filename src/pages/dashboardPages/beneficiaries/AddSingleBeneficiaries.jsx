import React from 'react';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet';
import { useNavigate, Link, useLoaderData, useRevalidator } from 'react-router';
import axios from "axios";
import { toBN } from "react-en-bn";
import { FaEye } from 'react-icons/fa6';
// import Select from 'react-select'

const API_URL = import.meta.env.VITE_API_URL;

const AddSingleBeneficiaries = () => {
    const revalidator = useRevalidator();
    const loadedBeneficiaries = useLoaderData();
    // const loadedFiscalYears = useLoaderData();

    const initialFormData = {
        fiscalYear: '',
        benefitsName: '',
        beneficiaryName: '',
        fatherName: '',
        motherName: '',
        gender: '',
        spouse: '',
        holdingNo: '',
        ward: '',
        village: '',
        identificationNumber: '',
        dob: '',
        mobileNo: ''
    };

    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const [beneficiaries, setBeneficiaries] = useState([]);
    const [beneficiariesObject, setBeneficiariesObject] = useState({});

    const [benefits, setBenefits] = useState([]);
    const [benefitsObject, setBenefitsObject] = useState({});
    const [fiscalYears, setFiscalYears] = useState([]);
    const [fiscalyearObject, setFiscalyearObject] = useState({});

    const [dataLoading, setDataLoading] = useState(false);


    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalBeneficiaries, setTotalBeneficiaries] = useState(0);

    const limit = 10;

    // Handle Pagination when current page exceeds total pages
    useEffect(() => {
        if (
            totalPages > 0 &&
            currentPage > totalPages
        ) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    // Load Beneficiaries info with pagination
    useEffect(() => {
        const fetchBeneficiaries = async () => {
            try {
                setDataLoading(true);

                const response = await axios.get(
                    `${API_URL}/beneficiaries-data`,
                    {
                        params: {
                            page: currentPage,
                            limit,
                        },
                    }
                );

                const data = response.data;

                setBeneficiaries(data.beneficiaries || []);
                setTotalPages(data.totalPages || 0);
                setTotalBeneficiaries(data.totalBeneficiaries || 0);
            } catch (error) {
                console.error(
                    "উপকারভোগীর তথ্য লোড হতে সমস্যা হচ্ছে:",
                    error
                );

                toast.error("উপকারভোগীর তথ্য লোড হতে ব্যর্থ হয়েছে");
            } finally {
                setDataLoading(false);
            }
        };

        fetchBeneficiaries();
    }, [currentPage, loadedBeneficiaries]);

    useEffect(() => {
        const fetchFiscalYears = async () => {
            try {
                const res = await fetch(`${API_URL}/fiscalYears`);
                const data = await res.json();
                // console.log("DATA", data);
                setFiscalYears(data);
                const tempFiscalYearsObject = {};
                data.forEach(fiscalYear => {
                    tempFiscalYearsObject[fiscalYear.fiscalYear] = fiscalYear._id;
                });
                setFiscalyearObject(tempFiscalYearsObject);
            } catch (error) {
                console.error('অর্থবছরের তথ্য লোড হতে ত্রুটি হয়েছে:', error);
            }
        };
        fetchFiscalYears();
    }, []);

    useEffect(() => {
        const fetchBenefits = async () => {
            try {
                const res = await fetch(`${API_URL}/benefits`);
                const data = await res.json();
                // console.log("DATA", data);
                setBenefits(data);
                const tempBenefitsObject = {};
                data.forEach(benefit => {
                    tempBenefitsObject[benefit.benefitsName] = benefit._id;
                });
                setBenefitsObject(tempBenefitsObject);
            } catch (error) {
                console.error('উপকারের নাম লোড হতে ত্রুটি হয়েছে:', error);
            }
        };
        fetchBenefits();
    }, []);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.fiscalYear) {
            newErrors.fiscalYear = "অর্থবছর বাছাই করতে হবে";
        }
        if (!formData.benefitsName) {
            newErrors.benefitsName = "উপকারের নাম বাছাই করতে হবে";
        }
        if (!formData.beneficiaryName) {
            newErrors.beneficiaryName = "উপকারভোগীর নাম লিখতে হবে";
        }
        if (!formData.identificationNumber) {
            newErrors.identificationNumber = "এনআইডি/জন্মনিবন্ধন নাম্বার লিখতে হবে";
        }
        if (!formData.mobileNo) {
            newErrors.mobileNo = "মোবাইল নাম্বার অবশ্যই লিখতে হবে";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }

        const resultInfo = {

            fiscalYearId: fiscalyearObject[formData.fiscalYear],
            fiscalYear: formData.fiscalYear,
            benefitsId: benefitsObject[formData.benefitsName],
            benefitsName: formData.benefitsName,
            beneficiaryName: formData.beneficiaryName,
            fatherName: formData.fatherName,
            motherName: formData.motherName,
            gender: formData.gender,
            spouse: formData.spouse,
            holdingNo: formData.holdingNo,
            ward: formData.ward,
            village: formData.village,
            identificationNumber: formData.identificationNumber,
            dob: formData.dob,
            mobileNo: formData.mobileNo,
        };

        // Save Result information to the database
        const result = await fetch(`${API_URL}/beneficiaries`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(resultInfo)
        })

        const data = await result.json();

        if (result.ok && data.insertedId) {
            toast.success(`${formData.beneficiaryName} সফলভাবে যুক্ত হয়েছে`);

            // Reset all input fields
            setFormData(initialFormData);

            // Reset validation errors
            setErrors({});

            // Refresh project list
            setCurrentPage(1);
            revalidator.revalidate();
        } else {
            toast.error('উপকারভোগীর তথ্য যুক্ত করতে ব্যর্থ হয়েছে।');
        }
    };
    return (
        <>
            <div>
                <h2 className="text-xl md:text-center font-bold mt-5 p-2 underline">উপকারভোগীর তথ্য যুক্ত করুন</h2>
                <div className="mx-auto mt-5 p-2">
                    <form onSubmit={handleSubmit} className="w-full">

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    <span className="label-text">অর্থবছর বাছাই করুন:</span>
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <select
                                    name="fiscalYear"
                                    value={formData.fiscalYear}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                >
                                    <option value="" className="font-bold">অর্থবছর বাছাই করুন</option>
                                    {Object.keys(fiscalyearObject).map((fiscalYear, index) => (
                                        <option key={index} value={fiscalYear}>
                                            {fiscalYear}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            {errors.fiscalYear && <p className='text-red-500 text-xs'>{errors.fiscalYear}</p>}
                        </div>


                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    <span className="label-text"> উপকারের নাম বাছাই করুন:</span>
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <select
                                    name="benefitsName"
                                    value={formData.benefitsName}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                >
                                    <option value="" className="font-bold">উপকারের নাম বাছাই করুন</option>
                                    {Object.keys(benefitsObject).map((benefit, index) => (
                                        <option key={index} value={benefit}>
                                            {benefit}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            {errors.benefitsName && <p className='text-red-500 text-xs'>{errors.benefitsName}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    উপকারভোগীর নাম:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <textarea
                                    type="text"
                                    name="beneficiaryName"
                                    placeholder="উপকারভোগীর নাম লিখুন"
                                    value={formData.beneficiaryName}
                                    rows={3}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.beneficiaryName && <p className='text-red-500 text-xs'>{errors.beneficiaryName}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    পিতার নাম:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <textarea
                                    type="text"
                                    name="fatherName"
                                    placeholder="পিকার নাম লিখুন"
                                    value={formData.fatherName}
                                    rows={3}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.fatherName && <p className='text-red-500 text-xs'>{errors.fatherName}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    মাতার নাম:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="motherName"
                                    placeholder="মাতার নাম লিখুন"
                                    value={formData.motherName}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.motherName && <p className='text-red-500 text-xs'>{errors.motherName}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    লিঙ্গ:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="gender"
                                    placeholder="লিঙ্গ লিখুন"
                                    value={formData.gender}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.gender && <p className='text-red-500 text-xs'>{errors.gender}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    স্বামী/ স্ত্রী:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="spouse"
                                    placeholder="স্বামী অথবা স্ত্রীর নাম লিখুন"
                                    value={formData.spouse}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.spouse && <p className='text-red-500 text-xs'>{errors.spouse}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    হোল্ডিং নম্বর:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="holdingNo"
                                    placeholder="হোল্ডিং নাম্বার লিখুন"
                                    value={formData.holdingNo}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.holdingNo && <p className='text-red-500 text-xs'>{errors.holdingNo}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    ওয়ার্ড নম্বর:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="ward"
                                    placeholder="ওয়ার্ড নাম্বার লিখুন"
                                    value={formData.ward}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.ward && <p className='text-red-500 text-xs'>{errors.ward}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    গ্রামের নাম:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="village"
                                    placeholder="গ্রামের নাম লিখুন"
                                    value={formData.village}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.village && <p className='text-red-500 text-xs'>{errors.village}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    জন্মনিবন্ধন/ এনআইডি নাম্বার:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="identificationNumber"
                                    placeholder="জন্মনিবন্ধন/ এনআইডি নাম্বার লিখুন"
                                    value={formData.identificationNumber}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.identificationNumber && <p className='text-red-500 text-xs'>{errors.identificationNumber}</p>}
                        </div>



                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    জন্মতারিখ:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="dob"
                                    placeholder="জন্মতারিখ লিখুন"
                                    value={formData.dob}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.dob && <p className='text-red-500 text-xs'>{errors.dob}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    মোবাইল নম্বর:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="mobileNo"
                                    placeholder="প্রকল্পের ম্যাপের লোকেশন লিখুন"
                                    value={formData.mobileNo}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.mobileNo && <p className='text-red-500 text-xs'>{errors.mobileNo}</p>}
                        </div>


                        <div className="md:flex md:items-center">
                            <div className="md:w-1/3"></div>
                            <div className="md:w-2/3">

                                <input
                                    className="shadow bg-purple-500 hover:bg-purple-400 focus:shadow-outline focus:outline-none text-white 
                       font-bold py-2 px-4 mb-10 rounded"
                                    value="সংরক্ষণ করুন"
                                    type="submit"
                                />
                            </div>
                        </div>
                    </form>
                </div>
            </div>


            {/* ---------- table section start------------- */}

            <div className="w-full max-w-full">
                {/* Responsive Table Wrapper */}
                <div className="w-full overflow-x-auto rounded-lg border border-gray-300 shadow-sm">
                    <table className="table w-full min-w-300 border-collapse">
                        {/* Table Header */}
                        <thead className="bg-green-50">
                            <tr className="text-base lg:text-lg font-bold">
                                {[
                                    "ক্রম",
                                    "উপকারভোগীর নাম",
                                    "পিতা",
                                    "মাতা",
                                    "লিঙ্গ",
                                    "স্বামী/স্ত্রী",
                                    "পরিচিতি নম্বর",
                                    "জন্মতারিখ",
                                    "মোবাইল নাম্বার",
                                    "ভাতার নাম",
                                    "অর্থবছর",
                                    "কার্যক্রম"
                                ].map((heading, index) => (
                                    <th
                                        key={index}
                                        className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap"
                                    >
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {dataLoading ? (
                                <tr>
                                    <td colSpan={11} className="text-center py-5">
                                        Loading...
                                    </td>
                                </tr>

                            ) : beneficiaries.length === 0 ? (
                                <tr>
                                    <td colSpan={11} className="text-center py-5">
                                        কোনো উপকারভোগীর ডেটা পাওয়া যায়নি
                                    </td>
                                </tr>

                            ) : (

                                beneficiaries.map((beneficiary, index) => (
                                    <tr
                                        key={beneficiary._id}
                                        className="hover:bg-gray-100 text-sm lg:text-base"
                                    >

                                        <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                            {toBN((currentPage - 1) * limit + index + 1)}
                                        </td>
                                        <td className="border border-gray-300 px-3 py-3 min-w-37.5 whitespace-normal wrap-break-word">
                                            {beneficiary.beneficiaryName}
                                        </td>
                                        <td className="border border-gray-300 px-3 py-3 min-w-50 whitespace-normal wrap-break-word">
                                            {beneficiary.fatherName}
                                        </td>
                                        <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                            {beneficiary.motherName}
                                        </td>

                                        <td className="border border-gray-300 px-3 py-3 min-w-45 whitespace-normal wrap-break-word">
                                            {beneficiary.gender}
                                        </td>

                                        <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                            {beneficiary.spouse}
                                        </td>

                                        <td className="border border-gray-300 px-3 py-3 min-w-30 whitespace-normal wrap-break-word">
                                            {beneficiary.identificationNumber}
                                        </td>



                                        <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                            {beneficiary.dob}
                                        </td>

                                        <td className="border border-gray-300 px-3 py-3 text-center min-w-30 whitespace-normal">
                                            {beneficiary.mobileNo}
                                        </td>

                                        <td className="border border-gray-300 px-3 py-3 text-center min-w-30 whitespace-normal">
                                            {beneficiary.benefitsName}
                                        </td>

                                        <td className="border border-gray-300 px-3 py-3 text-center min-w-30 whitespace-normal">
                                            {beneficiary.fiscalYear}
                                        </td>

                                        <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">

                                            <Link
                                                to={`/dashboard/loadBeneficiary/${beneficiary._id}`}
                                                className="inline-flex items-center justify-center gap-2 btn btn-outline btn-accent btn-sm"
                                            >
                                                <FaEye />
                                                বিস্তারিত
                                            </Link>
                                        </td>
                                    </tr>

                                ))

                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ---------- table section end------------- */}

            {/* Pagination */}
            <div className="flex flex-wrap justify-center items-center gap-3 mt-5">
                <button
                    onClick={() =>
                        setCurrentPage((prev) => prev - 1)
                    }
                    disabled={
                        currentPage === 1 || dataLoading
                    }
                    className="btn"
                >
                    পূর্ববর্তী
                </button>

                <span className="font-semibold">
                    Page {toBN(currentPage)} of{" "}
                    {toBN(totalPages)}
                </span>

                <button
                    onClick={() =>
                        setCurrentPage((prev) => prev + 1)
                    }
                    disabled={
                        currentPage >= totalPages ||
                        totalPages === 0 ||
                        dataLoading
                    }
                    className="btn"
                >
                    পরবর্তী
                </button>
            </div>
        </>
    );
};

export default AddSingleBeneficiaries;
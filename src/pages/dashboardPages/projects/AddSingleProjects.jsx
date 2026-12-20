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

const AddSingleProjects = () => {

    const revalidator = useRevalidator();
    const loadedProjects = useLoaderData();
    // const loadedFiscalYears = useLoaderData();

    const initialFormData = {
        fiscalYearId: '',
        fiscalYear: '',
        projectsTypeId: '',
        projectTypes: '',
        projectsName: '',
        projectsDetails: '',
        projectBudget: '',
        projectImplementingPerson: '',
        numberOfBeneficiaries: '',
        projectLocation: '',
        ward: '',
        village: '',
        locationInMap: ''
    };

    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const [projects, setProjects] = useState([]);
    const [projectObject, setProjectObject] = useState({});

    const [projectTypes, setProjectTypes] = useState([]);
    const [projectTypeObject, setProjectTypeObject] = useState({});
    const [fiscalYears, setFiscalYears] = useState([]);
    const [fiscalyearObject, setFiscalyearObject] = useState({});

    const [dataLoading, setDataLoading] = useState(false);


    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalProjects, setTotalProjects] = useState(0);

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

    // Load projects info with pagination
    useEffect(() => {
        const fetchProjects = async () => {
            try {
                setDataLoading(true);

                const response = await axios.get(
                    `${API_URL}/projects-data`,
                    {
                        params: {
                            page: currentPage,
                            limit,
                        },
                    }
                );

                const data = response.data;

                setProjects(data.projects || []);
                setTotalPages(data.totalPages || 0);
                setTotalProjects(data.totalProjects || 0);
            } catch (error) {
                console.error(
                    "প্রকল্পের তথ্য লোড হতে সমস্যা হচ্ছে:",
                    error
                );

                toast.error("প্রকল্পের তথ্য লোড হতে ব্যর্থ হয়েছে");
            } finally {
                setDataLoading(false);
            }
        };

        fetchProjects();
    }, [currentPage, loadedProjects]);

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
        const fetchProjectTypes = async () => {
            try {
                const res = await fetch(`${API_URL}/projectTypes`);
                const data = await res.json();
                // console.log("DATA", data);
                setProjectTypes(data);
                const tempProjectTypesObject = {};
                data.forEach(projectType => {
                    tempProjectTypesObject[projectType.projectTypes] = projectType._id;
                });
                setProjectTypeObject(tempProjectTypesObject);
            } catch (error) {
                console.error('প্রকল্পের ধরন লোড হতে ত্রুটি হয়েছে:', error);
            }
        };
        fetchProjectTypes();
    }, []);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.fiscalYear) {
            newErrors.fiscalYear = "অর্থবছর বাছাই করতে হবে";
        }
        if (!formData.projectTypes) {
            newErrors.projectTypes = "প্রকল্পের ধরন বাছাই করতে হবে";
        }
        if (!formData.projectsName) {
            newErrors.projectsName = "প্রকল্পের নাম অবশ্যই লিখতে হবে";
        }
        if (!formData.projectBudget) {
            newErrors.projectBudget = "প্রকল্পের বাজেট অবশ্যই লিখতে হবে";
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
            projectsTypeId: projectTypeObject[formData.projectTypes],
            projectTypes: formData.projectTypes,
            projectsName: formData.projectsName,
            projectsDetails: formData.projectsDetails,
            projectBudget: formData.projectBudget,
            projectImplementingPerson: formData.projectImplementingPerson,
            numberOfBeneficiaries: formData.numberOfBeneficiaries,
            projectLocation: formData.projectLocation,
            ward: formData.ward,
            village: formData.village,
            locationInMap: formData.locationInMap,
        };

        // Save Result information to the database
        const result = await fetch(`${API_URL}/projects`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(resultInfo)
        })

        const data = await result.json();

        if (result.ok && data.insertedId) {
            toast.success(`${formData.projectsName} সফলভাবে যুক্ত হয়েছে`);

            // Reset all input fields
            setFormData(initialFormData);

            // Reset validation errors
            setErrors({});

            // Refresh project list
            setCurrentPage(1);
            revalidator.revalidate();
        } else {
            toast.error('প্রকল্পের তথ্য যুক্ত করতে ব্যর্থ হয়েছে।');
        }
    };

    return (
        <>
            <div>
                <h2 className="text-xl md:text-center font-bold mt-5 p-2 underline">প্রকল্পের তথ্য যুক্ত করুন</h2>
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
                                    <span className="label-text"> তহবিলের উৎস/ প্রকল্পের ধরন বাছাই করুন:</span>
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <select
                                    name="projectTypes"
                                    value={formData.projectTypes}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                >
                                    <option value="" className="font-bold">তহবিলের উৎস/ প্রকল্পের ধর বাছাই করুন</option>
                                    {Object.keys(projectTypeObject).map((projectType, index) => (
                                        <option key={index} value={projectType}>
                                            {projectType}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            {errors.projectTypes && <p className='text-red-500 text-xs'>{errors.projectTypes}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    প্রকল্পের নাম:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <textarea
                                    type="text"
                                    name="projectsName"
                                    placeholder="প্রকল্পের নাম লিখুন"
                                    value={formData.projectsName}
                                    rows={3}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.projectsName && <p className='text-red-500 text-xs'>{errors.projectsName}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    প্রকল্পের বিস্তারিত:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <textarea
                                    type="text"
                                    name="projectsDetails"
                                    placeholder="প্রকল্পের বিস্তারিত লিখুন"
                                    value={formData.projectsDetails}
                                    rows={3}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.projectsDetails && <p className='text-red-500 text-xs'>{errors.projectsDetails}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    প্রকল্পের বরাদ্দ:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="projectBudget"
                                    placeholder="প্রকল্পের বরাদ্ধ লিখুন"
                                    value={formData.projectBudget}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.projectBudget && <p className='text-red-500 text-xs'>{errors.projectBudget}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    প্রকল্প বাস্তবায়নের মাধ্যম/ ঠিকাদার/সভাপতি:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="projectImplementingPerson"
                                    placeholder="প্রকল্প বাস্তবায়নের মাধ্যম লিখুন"
                                    value={formData.projectImplementingPerson}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.projectImplementingPerson && <p className='text-red-500 text-xs'>{errors.projectImplementingPerson}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    উপকারভোগীর সংখ্যা:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="numberOfBeneficiaries"
                                    placeholder="উপকারভোগীর সংখ্যা লিখুন"
                                    value={formData.numberOfBeneficiaries}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.numberOfBeneficiaries && <p className='text-red-500 text-xs'>{errors.numberOfBeneficiaries}</p>}
                        </div>

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    প্রকল্পের অবস্থান:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="projectLocation"
                                    placeholder="প্রকল্পের অবস্থান লিখুন"
                                    value={formData.projectLocation}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.projectLocation && <p className='text-red-500 text-xs'>{errors.projectLocation}</p>}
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
                                    ম্যাপে প্রকল্পের অবস্থান:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="locationInMap"
                                    placeholder="প্রকল্পের ম্যাপের লোকেশন লিখুন"
                                    value={formData.locationInMap}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.locationInMap && <p className='text-red-500 text-xs'>{errors.locationInMap}</p>}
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

            {/* Project Table */}
            <div className="mt-14 mx-2 my-5">
                <div className="flex flex-wrap justify-center items-center gap-4 mb-10">
                    <h1 className="text-3xl font-bold text-center">
                        মোট প্রকল্প:{" "}
                        {toBN(totalProjects)}
                    </h1>

                    <Link
                        to="/dashboard"
                        className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded-tl-md rounded-br-md"
                    >
                        ড্যাশবোর্ড
                    </Link>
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
                                        "প্রকল্পের নাম",
                                        "প্রকল্পের বিস্তারিত",
                                        "প্রকল্পের বরাদ্দ",
                                        "প্রকল্প বাস্তবায়নের মাধ্যম/ঠিকাদার/সভাপতি",
                                        "উপকারভোগীর সংখ্যা",
                                        "প্রকল্পের অবস্থান",
                                        "ম্যাপে প্রকল্পের অবস্থান",
                                        "অর্থবছর",
                                        "তহবিলের উৎস",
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

                                ) : projects.length === 0 ? (
                                    <tr>
                                        <td colSpan={11} className="text-center py-5">
                                            কোনো প্রকল্প ডেটা পাওয়া যায়নি
                                        </td>
                                    </tr>

                                ) : (

                                    projects.map((project, index) => (

                                        <tr
                                            key={project._id}
                                            className="hover:bg-gray-100 text-sm lg:text-base"
                                        >

                                            <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                                {toBN((currentPage - 1) * limit + index + 1)}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 min-w-37.5 whitespace-normal wrap-break-word">
                                                {project.projectsName}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 min-w-50 whitespace-normal wrap-break-word">
                                                {project.projectsDetails}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                                {project.projectBudget}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 min-w-45 whitespace-normal wrap-break-word">
                                                {project.projectImplementingPerson}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                                {project.numberOfBeneficiaries}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 min-w-30 whitespace-normal wrap-break-word">
                                                {project.projectLocation}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                                {project.locationInMap ? (
                                                    <a
                                                        href={project.locationInMap}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-blue-600 underline hover:text-blue-800"
                                                    >
                                                        ম্যাপে দেখুন
                                                    </a>
                                                ) : (
                                                    "অবস্থান নেই"
                                                )}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                                {project.fiscalYear}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 text-center min-w-30 whitespace-normal">
                                                {project.projectTypes}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">

                                                <Link
                                                    to={`/dashboard/loadProject/${project._id}`}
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
            </div>
        </>
    );
};

export default AddSingleProjects;
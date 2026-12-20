import React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { Link, useLoaderData } from 'react-router';
import { MdDelete } from 'react-icons/md';
import { HiPencilAlt } from 'react-icons/hi';
import { toBN } from 'react-en-bn';
import { useRevalidator } from "react-router";

const API_URL = import.meta.env.VITE_API_URL;

const AddFiscalYear = () => {
    const revalidator = useRevalidator();
    const loadedFiscalYears = useLoaderData();
    const [fiscalYears, setFiscalYears] = useState(loadedFiscalYears || []);

    const [formData, setFormData] = useState({
        fiscalYear: '',
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    // IMPORTANT: Update local state whenever loader data changes
    useEffect(() => {
        setFiscalYears(loadedFiscalYears || []);
    }, [loadedFiscalYears]);


    const validateForm = () => {
        const newErrors = {};
        if (!formData.fiscalYear) {
            newErrors.fiscalYear = "Fiscal Year is Required";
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

        const fiscalyears = {
            fiscalYear: formData.fiscalYear,
        };

        // Save Services information to the database
        const result = await fetch(`${API_URL}/fiscalYears`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(fiscalyears)
        })

        const data = await result.json();
        // console.log("FOUND", data);

        if (data.insertedId) {
            toast.success(`${formData.fiscalYear} অর্থবছর সফলভাবে যুক্ত হয়েছে।`);
            setFormData({ fiscalYear: "" });
            setErrors({});

            revalidator.revalidate();
        } else {
            toast.error('অর্থবছরের তথ্য যোগ করতে ব্যর্থ হয়েছে।');
        }
    };


    // DELETE PROJECT
    const handleDelete = async (_id) => {

        // Confirmation message
        const confirmDelete = window.confirm(
            "আপনি কি নিশ্চিত যে এই তথ্য টি মুছে ফেলতে চান?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const result = await fetch(
                `${API_URL}/fiscalYear/${_id}`,
                {
                    method: "DELETE",
                }
            );

            if (!result.ok) {
                throw new Error("ডিলিট ফেইলড");
            }

            const data = await result.json();

            if (data.deletedCount > 0) {
                toast.success("অর্থবছর ডেটা সফলভাবে ডিলিট হয়েছে");

                // Reload loader data
                revalidator.revalidate();
            } else {
                toast.error("ডেটা পাওয়া যায়নি");
            }
        } catch (error) {
            console.error(error);
            toast.error("অর্থবছর ডিলিট করা সম্ভব হয়নি।");
        }
    };

    return (
        <>
            <div className="p-4">
                <h2 className="text-xl md:text-center font-bold mt-5 p-2 underline">অর্থবছর যুক্তকরুন</h2>
                <div className="mx-auto mt-5 p-2">
                    <form onSubmit={handleSubmit} className="w-full">

                        <div className="md:flex md:items-center mb-6">
                            <div className="md:w-1/3">
                                <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                                    অর্থবছর:
                                </label>
                            </div>
                            <div className="md:w-1/3">
                                <input
                                    type="text"
                                    name="fiscalYear"
                                    value={formData.fiscalYear}
                                    onChange={handleInputChange}
                                    className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                />
                            </div>
                            {errors.fiscalYear && <p className='text-red-500 text-xs'>{errors.fiscalYear}</p>}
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

            <div>
                <div className="mt-14 mx-2 my-5">
                    <div className="flex justify-center justify-items-center">
                        <h1 className="text-2xl font-bold text-center mb-10">
                            মোট এন্ট্রি : {toBN(fiscalYears.length)}
                        </h1>
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <Link to="/dashboard">
                            <button
                                className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white 
py-2 px-4 border border-blue-500 hover:border-transparent rounded-tl-md rounded-br-md"
                            >
                                ড্যাশবোর্ড
                            </button>
                        </Link>
                    </div>

                    <div className="w-full max-w-full">
                        <div className="w-full overflow-x-auto rounded-lg border border-gray-300 shadow-sm">
                            <table className="table w-full min-w-300 border-collapse">
                                <thead className="bg-green-50">
                                    <tr className="text-base lg:text-lg font-bold">
                                        <th className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                            ক্রম
                                        </th>
                                        <th className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                            অর্থবছর
                                        </th>
                                        <th className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                            কার্যক্রম
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>

                                    {fiscalYears.map((fiscalYear, index) => (
                                        <tr key={fiscalYear._id}
                                            className="hover:bg-gray-100 text-sm lg:text-base"
                                        >
                                            <td className="border border-gray-300 px-3 py-3 min-w-37.5 whitespace-normal wrap-break-word">
                                                {toBN(index + 1)}
                                            </td>
                                            <td className="border border-gray-300 px-3 py-3 min-w-37.5 whitespace-normal wrap-break-word">
                                                {fiscalYear.fiscalYear}
                                            </td>
                                            <td className="border border-gray-300 px-3 py-3 min-w-37.5 whitespace-normal wrap-break-word">
                                                <Link to={`/dashboard/fiscalYear/${fiscalYear._id}`}>
                                                    <button className="btn btn-outline btn-accent m-1">
                                                        <HiPencilAlt /> সংশোধন
                                                    </button>
                                                </Link>
                                                <button onClick={() => handleDelete(fiscalYear._id)}
                                                    className="btn btn-outline btn-error m-1">
                                                    {/* className="btn btn-outline btn-error m-1" disabled={true}> */}
                                                    <MdDelete />বাতিল
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </ >
    );
};

export default AddFiscalYear;
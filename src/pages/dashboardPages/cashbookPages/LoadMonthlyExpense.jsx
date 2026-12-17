import React, { useState, useEffect } from "react";
import {
    useNavigate,
    Link,
    useLoaderData,
    useRevalidator,
} from "react-router";
import axios from "axios";
import toast from "react-hot-toast";
import { toBN } from "react-en-bn";
import { MdDelete } from "react-icons/md";
import { HiPencilAlt } from 'react-icons/hi';
import { FaEye } from 'react-icons/fa6';
import { FaFileExcel } from "react-icons/fa";

// const API_URL = "http://localhost:5000";
const API_URL = import.meta.env.VITE_API_URL;

const LoadMonthlyExpense = () => {
    const revalidator = useRevalidator();
    const loaderData = useLoaderData();
    const loadedMonthlyExpense = loaderData.expenses;
    const loadedYears = loaderData.years;

    const [expenses, setExpenses] = useState([]);
    const [months, setMonths] = useState([]);
    const [years, setYears] = useState([]);

    const [refresh, setRefresh] = useState(false);

    const [filters, setFilters] = useState({
        yearId: "",
        monthId: "",
        voucherNo: "",
        chequeNo: "",
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [dataLoading, setDataLoading] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalEntries, setTotalEntries] = useState(0);
    const [formData, setFormData] = useState({
        year: '',
        monthName: '',
        voucherNo: '',
        chequeNo: '',
    });

    const limit = 10;

    useEffect(() => {
        const fetchExpenses = async () => {
            try {
                setDataLoading(true);

                const response = await axios.get(
                    `${API_URL}/filter-monthly-expense-data`,
                    {
                        params: {
                            page: currentPage,
                            limit,
                            yearId: filters.yearId,
                            monthId: filters.monthId,
                            voucherNo: filters.voucherNo,
                            chequeNo: filters.chequeNo,
                        },
                    }
                );

                const data = response.data;

                setExpenses(data.expenses || []);
                setTotalPages(data.totalPages || 0);
                setTotalEntries(
                    data.totalEntries || 0
                );
            } catch (error) {
                console.error(
                    "Expense Loading Error:",
                    error
                );

                toast.error("Failed to load monthly expenses");
            } finally {
                setDataLoading(false);
            }
        };

        fetchExpenses();
    }, [currentPage, filters, refresh]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;

        setFilters((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Reset pagination when filter changes
        setCurrentPage(1);
    };

    // Load year dropdown data
    useEffect(() => {
        const fetchYears = async () => {
            try {
                const response = await axios.get(
                    `${API_URL}/years`
                );
                setYears(response.data || []);
            } catch (error) {
                console.error("Year Loading Error:", error);
                toast.error("Failed to load year data");
            }
        };
        fetchYears();
    }, []);

    // Load month dropdown data
    useEffect(() => {
        const fetchMonths = async () => {
            try {
                const response = await axios.get(
                    `${API_URL}/months`
                );

                setMonths(response.data || []);
            } catch (error) {
                console.error("Month Loading Error:", error);
                toast.error("Failed to load months");
            }
        };
        fetchMonths();
    }, []);

    // Delete Monthly Income
    const handleDelete = async (_id) => {
        const confirmDelete = window.confirm(
            "আপনি কি নিশ্চিত যে আপনি এই উপকারভোগীর তথ্য মুছে ফেলতে চান?"
        );

        if (!confirmDelete) return;

        try {
            const response = await axios.delete(
                `${API_URL}/expense/${_id}`
            );

            if (response.status === 200) {

                toast.success(
                    "ব্যয়ের তথ্য সফলভাবে মুছে ফেলা হয়েছে"
                );

                // Last record on current page deleted
                if (
                    expenses.length === 1 &&
                    currentPage > 1
                ) {
                    setCurrentPage(prev => prev - 1);
                } else {
                    // Reload table data
                    setRefresh(prev => !prev);
                }
            }

        } catch (error) {
            console.error("Delete Error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to delete monthly expense"
            );
        }
    };

    const downloadIncomeExcel = () => {
        try {
            const yearId = filters.yearId || "all";
            const monthId = filters.monthId || "all";

            const downloadUrl =
                //  `http://localhost:5000/download-beneficiaries-excel` +
                `${API_URL}/download-monthly-expense-excel` +
                `?yearId=${encodeURIComponent(yearId)}` + `&monthId=${encodeURIComponent(monthId)}`;

            // Direct browser download
            const link = document.createElement("a");

            link.href = downloadUrl;
            link.download = "expense.xlsx"; // name must be similiar in front-end and back-end

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            toast.success("Excel ফাইল ডাউনলোড শুরু হয়েছে!");

        } catch (error) {
            console.error("Excel Download Error:", error);
            toast.error("Excel ফাইল ডাউনলোড করা যায়নি!");
        }
    };

    return (
        <>
            <div className="max-w-xl mx-auto p-6">
                <h1 className="text-2xl font-bold mb-5">
                    ব্যয়ের তালিকা
                </h1>
                <form
                    onSubmit={(e) => e.preventDefault()}
                    className="space-y-4"
                >
                    {/* Year Filter */}
                    <div>
                        <label className="block mb-2 font-semibold">
                            বছর বাছাই করুন
                        </label>

                        <select
                            name="yearId"
                            className="select select-bordered w-full"
                            value={filters.yearId}
                            onChange={handleFilterChange}
                        >
                            <option value="">বছরসমূহ</option>

                            {years.map((year) => (
                                <option
                                    key={year._id}
                                    value={year._id}
                                >
                                    {year.year}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Month Filter */}
                    <div>
                        <label className="block mb-2 font-semibold">
                            মাস বাছাই করুন
                        </label>

                        <select
                            name="monthId"
                            className="select select-bordered w-full"
                            value={filters.monthId}
                            onChange={handleFilterChange}
                        >
                            <option value="">মাসসমূহ</option>

                            {months.map((month) => (
                                <option
                                    key={month._id}
                                    value={month._id}
                                >
                                    {month.monthName}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Identification Number */}
                    <div>
                        <label className="block mb-2 font-semibold">
                            ভাউচার নং
                        </label>

                        <input
                            type="text"
                            name="voucherNo"
                            value={filters.voucherNo}
                            onChange={handleFilterChange}
                            placeholder="ভাউচার নাম্বার লিখুন"
                            className="input input-bordered w-full"
                        />
                    </div>

                    {/* Mobile Number */}
                    <div>
                        <label className="block mb-2 font-semibold">
                            চেক নং
                        </label>

                        <input
                            type="text"
                            name="chequeNo"
                            value={filters.chequeNo}
                            onChange={handleFilterChange}
                            placeholder="চেক নম্বর লিখুন"
                            className="input input-bordered w-full"
                        />
                    </div>

                    {/* Reset Filters */}
                    <button
                        type="button"
                        className="btn btn-outline w-full"
                        onClick={() => {
                            setFilters({
                                yearId: "",
                                monthId: "",
                                voucherNo: "",
                                chequeNo: "",
                            });

                            setCurrentPage(1);
                        }}
                    >
                        সকল তথ্য দেখুন
                    </button>
                </form>
            </div>

            {/* Income Table */}
            <div className="mt-14 mx-2 my-5">

                <div className="w-full mb-8 px-3 sm:px-4 lg:px-6">
                    <div
                        className="
                      w-full max-w-screen-2xl mx-auto
                      flex flex-col
                      sm:flex-row
                      sm:flex-wrap
                      lg:flex-nowrap
                      items-center
                      justify-between
                      gap-4 sm:gap-5
                      p-4 sm:p-5 lg:p-6
                      bg-white
                      rounded-xl
                      shadow-sm
                      border border-gray-200
                    "
                    >
                        {/* Total Entries */}
                        <div className="w-full sm:flex-1 text-center sm:text-left">
                            <h1
                                className="
                      text-xs
                      sm:text-sm
                      lg:text-xl
                      xl:text-2xl
                      font-bold
                      text-gray-800
                      leading-tight
                    "
                            >
                                মোট ডেটা:
                                <span className="text-green-700 ml-2">
                                    {toBN(totalEntries)}
                                </span>
                            </h1>
                        </div>

                        {/* Action Buttons */}
                        <div
                            className="
                      w-full sm:w-auto
                      flex flex-col
                      xs:flex-row
                      sm:flex-row
                      items-stretch sm:items-center
                      justify-center
                      gap-3
                    "
                        >
                            {/* Excel Download */}
                            <button
                                type="button"
                                onClick={downloadIncomeExcel}
                                disabled={loading}
                                className="
                      btn btn-success text-white
                      w-full sm:w-auto
                      min-h-11
                      px-5
                      text-xs
                      sm:text-sm
                      lg:text-xl
                      xl:text-2xl 
                      whitespace-nowrap
                      disabled:opacity-50
                    "
                            >
                                <FaFileExcel className="text-xl" />
                                {loading ? "Downloading..." : "ডাউনলোড"}
                            </button>

                            {/* Dashboard */}
                            <Link
                                to="/dashboard"
                                className="
                      w-full sm:w-auto
                      text-center
                      text-xs
                      sm:text-sm
                      lg:text-xl
                      xl:text-2xl
                      bg-transparent
                      hover:bg-blue-500
                      text-blue-700
                      hover:text-white
                      font-semibold
                      py-2.5 px-5
                      border border-blue-500
                      hover:border-transparent
                      rounded-tl-md rounded-br-md
                      transition-colors
                      whitespace-nowrap
                    "
                            >
                                ড্যাশবোর্ড
                            </Link>
                        </div>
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
                                        "বছর",
                                        "মাস",
                                        "প্রদানের তারিখ",
                                        "যাহাকে প্রদত্ত",
                                        "ভাউচার নং",
                                        "প্রতি ভাউচারে অর্থের পরিমাণ (টাকা)",
                                        "প্রদানের বিবরণ (খাত ভিত্তিক)",
                                        "চেক নং",
                                        "ব্যাংক হইতে উত্তোলনকৃত মোট অর্থের পরিমাণ",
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

                                ) : expenses.length === 0 ? (
                                    <tr>
                                        <td colSpan={11} className="text-center py-5">
                                            কোনো আয়ের তথ্য পাওয়া যায়নি
                                        </td>
                                    </tr>

                                ) : (

                                    expenses.map((expense, index) => (
                                        <tr
                                            key={expense._id}
                                            className="hover:bg-gray-100 text-sm lg:text-base"
                                        >

                                            <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                                {toBN((currentPage - 1) * limit + index + 1)}
                                            </td>
                                            <td className="border border-gray-300 px-3 py-3 min-w-37.5 whitespace-normal wrap-break-word">
                                                {expense.year}
                                            </td>
                                            <td className="border border-gray-300 px-3 py-3 min-w-50 whitespace-normal wrap-break-word">
                                                {expense.monthName}
                                            </td>
                                            <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                                {expense.dateOfPayment}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 min-w-45 whitespace-normal wrap-break-word">
                                                {expense.receivingPerson}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                                {expense.voucherNo}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 min-w-30 whitespace-normal wrap-break-word">
                                                {expense.paymentAmount}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">
                                                {expense.detailsOfExpense}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 text-center min-w-30 whitespace-normal">
                                                {expense.chequeNo}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 text-center min-w-30 whitespace-normal">
                                                {expense.chequeAmount}
                                            </td>

                                            <td className="border border-gray-300 px-3 py-3 text-center whitespace-nowrap">

                                                {/* <Link
                                                    to={`/dashboard/loadMonthlyIncome/${income._id}`}
                                                    className="inline-flex items-center justify-center gap-2 btn btn-outline btn-accent btn-sm"
                                                >
                                                    <FaEye />
                                                    বিস্তারিত
                                                </Link> */}
                                                <Link to={`/dashboard/expense/${expense._id}`}>
                                                    <button className="btn btn-outline btn-accent m-1">
                                                        <HiPencilAlt /> সংশোধন
                                                    </button>
                                                </Link>

                                                <button
                                                    onClick={() =>
                                                        handleDelete(
                                                            expense._id
                                                        )
                                                    }
                                                    className="btn btn-outline btn-error m-1"
                                                >
                                                    <MdDelete />
                                                    বাতিল
                                                </button>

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
                        Previous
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
                        Next
                    </button>
                </div>
            </div>
        </>
    );
};

export default LoadMonthlyExpense;
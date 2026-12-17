import React, { useState, useEffect } from "react";
import {
    useNavigate,
    Link,
    useLoaderData,
} from "react-router";
import axios from "axios";
import toast from "react-hot-toast";
import { toBN } from "react-en-bn";
// import { MdDelete } from "react-icons/md";Z
// import { HiPencilAlt } from 'react-icons/hi';
import { FaEye } from 'react-icons/fa6';
import * as XLSX from "xlsx";

const API_URL = import.meta.env.VITE_API_URL;

const AddMonthlyExpense = () => {
     // const revalidator = useRevalidator();
    const loadedMonthlyExpense = useLoaderData();
    const loadedYears = useLoaderData();
    const navigate = useNavigate();

    const [monthlyExpense, setMonthlyExpense] = useState([]);
    const [years, setYears] = useState([]);
    const [months, setMonths] = useState([]);

    const [yearId, setYearId] = useState("");
    const [monthId, setMonthId] = useState("");
    const [excelFile, setExcelFile] = useState(null);

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [dataLoading, setDataLoading] = useState(false);

    // Load Year dropdown data
    useEffect(() => {
        const fetchYears = async () => {
            try {
                const response = await axios.get(
                    `${API_URL}/years`
                );
                setYears(response.data || []);
            } catch (error) {
                console.error("Year Loading Error:", error);
                toast.error("বছর লোড করতে ব্যর্থ হয়েছে");
            }
        };
        fetchYears();
    }, []);

    // Load Month Type dropdown data
    useEffect(() => {
        const fetchMonths = async () => {
            try {
                const response = await axios.get(
                    `${API_URL}/months`
                );

                setMonths(response.data || []);
            } catch (error) {
                console.error("মাসের নাম লোডিং ত্রুটি:", error);
                toast.error("মাসের নাম লোড করতে ব্যর্থ হয়েছে");
            }
        };
        fetchMonths();
    }, []);

    const handleUpload = async (e) => {
        e.preventDefault();

        const form = e.currentTarget;

        if (!yearId) {
            setMessage("অনুগ্রহ করে একটি বছর নির্বাচন করুন");
            return;
        }

        if (!monthId) {
            setMessage("অনুগ্রহ করে মাস নির্বাচন করুন");
            return;
        }

        if (!excelFile) {
            setMessage("অনুগ্রহ করে একটি এক্সেল (Excel) ফাইল নির্বাচন করুন");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            // Required Excel column names
            const requiredColumns = [
                "dateOfPayment",
                "receivingPerson",
                "voucherNo",
                "paymentAmount",
                "detailsOfExpense",
                "chequeNo",
                "chequeAmount",
            ];

            // Normalize column names
            const normalizeColumn = (column) =>
                String(column || "")
                    .replace(/^\uFEFF/, "")
                    .trim()
                    .toLowerCase()
                    .replace(/[\s_-]+/g, "");

            // Read Excel file
            const arrayBuffer = await excelFile.arrayBuffer();

            const workbook = XLSX.read(arrayBuffer, {
                type: "array",
            });

            // Get first worksheet
            const sheetName = workbook.SheetNames[0];

            if (!sheetName) {
                throw new Error("Excel ফাইলে কোনো Worksheet পাওয়া যায়নি");
            }

            const worksheet = workbook.Sheets[sheetName];

            // Read first row as column headers
            const excelData = XLSX.utils.sheet_to_json(worksheet, {
                header: 1,
                defval: "",
                blankrows: false,
            });

            if (!excelData.length || !excelData[0].length) {
                throw new Error("Excel ফাইলে Column Name পাওয়া যায়নি");
            }

            const excelColumns = excelData[0]
                .map(normalizeColumn)
                .filter(Boolean);

            // Validate required columns
            const missingColumns = requiredColumns.filter(
                (column) =>
                    !excelColumns.includes(normalizeColumn(column))
            );

            if (missingColumns.length > 0) {
                const message =
                    "Excel ফাইলে প্রয়োজনীয় Column Name নেই: " +
                    missingColumns.join(", ");

                setMessage(message);
                toast.error(message);
                return;
            }

            // Prepare FormData
            const formData = new FormData();

            formData.append("yearId", yearId);
            formData.append("monthId", monthId);
            formData.append("excelFile", excelFile);

            // Upload Excel file
            const response = await axios.post(
                `${API_URL}/upload-monthly-expense-excel`,
                formData
            );

            setMessage(
                `${response.data.message}. Total Rows: ${response.data.insertedCount}`
            );

            toast.success("এক্সেল সফলভাবে আপলোড করা হয়েছে");

            // Reset form
            setExcelFile(null);
            setYearId("");
            setMonthId("");

            form.reset();

            navigate("/dashboard/loadMonthlyExpense");

            // Return to first page
            // setCurrentPage(1);

            // Refresh data
            // revalidator.revalidate();

        } catch (error) {
            console.error("Excel Upload Error:", error);

            const errorMessage =
                error.response?.data?.message ||
                error.message ||
                "Upload Failed";

            setMessage(errorMessage);
            toast.error(errorMessage);

        } finally {
            setLoading(false);
        }
    };

    // Delete Projects Info
    // const handleDelete = async (_id) => {
    //     const confirmDelete = window.confirm(
    //         "আপনি কি এই খরচের ডেটা মুছে ফেলতে চান?"
    //     );

    //     if (!confirmDelete) return;

    //     try {
    //         await axios.delete(
    //             `${API_URL}/monthlyIncome/${_id}`
    //         );

    //         toast.success("আয়ের ডেটা সফলভাবে মুছে ফেলা হয়েছে");

    //         // Refresh current page
    //         // revalidator.revalidate();

    //         // If the last record on the page was deleted,
    //         // move to the previous page
    //         if (
    //             projects.length === 1 &&
    //             currentPage > 1
    //         ) {
    //             setCurrentPage((prev) => prev - 1);
    //         } else {
    //             // Trigger data reload
    //             setCurrentPage((prev) => prev);
    //         }
    //     } catch (error) {
    //         console.error("Delete Error:", error);

    //         toast.error(
    //             error.response?.data?.message ||
    //             "আয়ের ডেটা মুছে ফেলা সম্ভব হয়নি"
    //         );
    //     }
    // };

    return (
        <>
            {/* Excel Upload Section */}
            <div className="max-w-xl mx-auto p-6">
                <h1 className="text-2xl font-bold mb-5">
                    এক্সেল ফাইল আপলোড সিস্টেম
                </h1>

                <form onSubmit={handleUpload}>

                    <label className="block mb-2 font-semibold">
                        বছর বাছাই করুন
                    </label>

                    <select
                        className="select select-bordered w-full mb-5"
                        value={yearId}
                        onChange={(e) =>
                            setYearId(e.target.value)
                        }
                    >
                        <option value="">বছর</option>

                        {years.map((year) => (
                            <option
                                key={year._id}
                                value={year._id}
                            >
                                {year.year}
                            </option>
                        ))}
                    </select>

                    <label className="block mb-2 font-semibold">
                        মাসের নাম বাছাই করুন
                    </label>

                    <select
                        className="select select-bordered w-full mb-5"
                        value={monthId}
                        onChange={(e) =>
                            setMonthId(e.target.value)
                        }
                    >
                        <option value="">মাসের নাম</option>

                        {months.map((month) => (
                            <option
                                key={month._id}
                                value={month._id}
                            >
                                {month.monthName}
                            </option>
                        ))}
                    </select>

                    <label className="block mb-2 font-semibold">
                        <h4> এক্সেল ফাইল বাছাই করুন </h4>
                        <span className="text-red-600 text-xs font-bold">আপলোডের পূর্বে এক্সেল শীটের কলাম ঠিক রাখুন। স্টারযুক্ত কলামে অবশ্যই তথ্য প্রদান করুন। </span>

                        <span className="text-green-600 text-xs font-bold">
                            (dateOfPayment*, &nbsp; receivingPerson, &nbsp; voucherNo*, &nbsp; paymentAmount, &nbsp; detailsOfExpense, &nbsp; chequeNo, &nbsp;chequeAmount)
                        </span>
                    </label>

                    <input
                        type="file"
                        accept=".xlsx,.xls"
                        className="file-input file-input-bordered w-full mb-5"
                        onChange={(e) =>
                            setExcelFile(
                                e.target.files?.[0] || null
                            )
                        }
                    />

                    <button
                        type="submit"
                        disabled={
                            loading ||
                            months.length === 0  // need to check here
                        }
                        className="btn btn-primary w-full"
                    >
                        {loading
                            ? "Uploading..."
                            : "এক্সেল ফাইল যোগ করুন"}
                    </button>
                </form>

                {message && (
                    <p className="mt-4 font-semibold">
                        {message}
                    </p>
                )}
            </div>
        </>
    );
};

export default AddMonthlyExpense;
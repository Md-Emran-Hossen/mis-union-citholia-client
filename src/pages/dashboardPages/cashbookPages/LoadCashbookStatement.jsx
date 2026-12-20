import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = import.meta.env.VITE_API_URL;

const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("bn-BD");
};

const LoadCashbookStatement = () => {
    const [yearId, setYearId] = useState("");
    const [monthId, setMonthId] = useState("");

    const [records, setRecords] = useState([]);
    const [summary, setSummary] = useState({
        totalReceivedTaxAmount: 0,
        totalBillAmount: 0,
        totalChequeAmount: 0,
        totalTransactions: 0,
    });

    const [collectorSummary, setCollectorSummary] = useState([]);
    const [loading, setLoading] = useState(false);

    const [months, setMonths] = useState([]);
    const [years, setYears] = useState([]);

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

    // Load Dashboard Data
    const fetchDashboard = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                `${API_URL}/api-cashbook-statement`,
                {
                    params: {
                        yearId: yearId || undefined,
                        monthId: monthId || undefined,
                    },
                }
            );

            if (response.data.success) {
                setRecords(response.data.records || []);

                setSummary(
                    response.data.summary || {
                        totalReceivedTaxAmount: 0,
                        totalBillAmount: 0,
                        totalChequeAmount: 0,
                        totalTransactions: 0,
                    }
                );

                setCollectorSummary(
                    response.data.collectorSummary || []
                );
            }
        } catch (error) {
            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "ডেটা লোড করতে সমস্যা হয়েছে"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, [yearId, monthId]);

    // Reset Filters
    const handleReset = () => {
        setYearId("");
        setMonthId("");
    };



    return (
        <div className="container mx-auto p-4">

            {/* Dashboard Title */}
            <h2 className="text-2xl font-bold mb-5">
                আয় ও ব্যয় ব্যবস্থাপনা ড্যাশবোর্ড
            </h2>

            {/* Year and Month Filter */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

                <div>
                    <label className="label font-semibold">
                        অর্থবছর / বছর নির্বাচন
                    </label>

                    <select
                        className="select select-bordered w-full"
                        value={yearId}
                        onChange={(e) => setYearId(e.target.value)}
                    >
                        <option value="">সকল বছর</option>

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

                <div>
                    <label className="label font-semibold">
                        মাস নির্বাচন
                    </label>

                    <select
                        className="select select-bordered w-full"
                        value={monthId}
                        onChange={(e) => setMonthId(e.target.value)}
                    >
                        <option value="">সকল মাস</option>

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

                <div className="flex items-end">
                    <button
                        onClick={handleReset}
                        className="btn btn-outline btn-primary w-full"
                    >
                        সকল ডেটা দেখুন
                    </button>
                </div>

            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

                <div className="card bg-base-100 shadow border">
                    <div className="card-body">
                        <h3 className="text-sm font-semibold">
                            মোট আদায়কৃত কর
                        </h3>

                        <p className="text-2xl font-bold text-primary">
                            ৳ {formatAmount(summary.totalReceivedTaxAmount)}
                        </p>
                    </div>
                </div>

                <div className="card bg-base-100 shadow border">
                    <div className="card-body">
                        <h3 className="text-sm font-semibold">
                            মোট বিলের পরিমাণ
                        </h3>

                        <p className="text-2xl font-bold text-success">
                            ৳ {formatAmount(summary.totalBillAmount)}
                        </p>
                    </div>
                </div>

                <div className="card bg-base-100 shadow border">
                    <div className="card-body">
                        <h3 className="text-sm font-semibold">
                            মোট চেকের পরিমাণ
                        </h3>

                        <p className="text-2xl font-bold text-warning">
                            ৳ {formatAmount(summary.totalChequeAmount)}
                        </p>
                    </div>
                </div>

                <div className="card bg-base-100 shadow border">
                    <div className="card-body">
                        <h3 className="text-sm font-semibold">
                            মোট লেনদেন
                        </h3>

                        <p className="text-2xl font-bold">
                            {formatAmount(summary.totalTransactions)}
                        </p>
                    </div>
                </div>

            </div>

            {/* Tax Collector Summary */}
            <div className="card bg-base-100 shadow border mb-8">

                <div className="card-body">

                    <h3 className="text-xl font-bold mb-3">
                        কর আদায়কারী অনুযায়ী মোট আদায়
                    </h3>

                    <div className="overflow-x-auto">

                        <table className="table table-zebra w-full">

                            <thead>
                                <tr>
                                    <th>ক্রমিক</th>
                                    <th>কর আদায়কারীর আইডি</th>
                                    <th>কর আদায়কারীর নাম</th>
                                    <th>মোট লেনদেন</th>
                                    <th>মোট আদায়কৃত কর</th>
                                </tr>
                            </thead>

                            <tbody>

                                {collectorSummary.length > 0 ? (
                                    collectorSummary.map((collector, index) => (
                                        <tr key={String(collector._id)}>
                                            <td>{formatAmount(index + 1)}</td>

                                            <td>
                                                {collector.taxCollectorId}
                                            </td>

                                            <td>
                                                {collector.taxCollectorName || "-"}
                                            </td>

                                            <td>
                                                {formatAmount(collector.totalTransactions)}
                                            </td>

                                            <td className="font-bold text-success">
                                                ৳ {formatAmount(
                                                    collector.totalReceivedTaxAmount
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center">
                                            কোনো তথ্য পাওয়া যায়নি
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

            {/* All Transactions */}
            <div className="card bg-base-100 shadow border">

                <div className="card-body">

                    <div className="flex justify-between items-center flex-wrap gap-2">

                        <h3 className="text-xl font-bold">
                            সকল লেনদেনের তালিকা
                        </h3>

                        <span className="badge badge-primary badge-lg">
                            মোট {formatAmount(records.length)} টি
                        </span>

                    </div>

                    {loading ? (
                        <div className="flex justify-center p-10">
                            <span className="loading loading-spinner loading-lg"></span>
                        </div>
                    ) : (

                        <div className="overflow-x-auto">

                            <table className="table table-bordered table-zebra w-full">

                                <thead>
                                    <tr>
                                        <th>ক্রমিক</th>
                                        <th>তারিখ</th>
                                        <th>কর আদায়কারীর আইডি</th>
                                        <th>কর আদায়কারীর নাম</th>
                                        <th>রসিদ নম্বর</th>
                                        <th>আদায়কৃত কর</th>
                                        <th>কর/আয়ের খাত</th>
                                        <th>বিল প্রাপকের নাম</th>
                                        <th>ভাউচার নম্বর</th>
                                        <th>বিলের পরিমাণ</th>
                                        <th>চেক নম্বর</th>
                                        <th>চেকে টাকার পরিমাণ</th>
                                        <th>সমাপনী স্থিতি</th>
                                        <th>মন্তব্য</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {records.length > 0 ? (
                                        records.map((item, index) => (
                                            <tr key={item._id}>
                                                <td>{formatAmount(index + 1)}</td>

                                                <td>{item.date || "-"}</td>

                                                <td>{item.taxCollectorId ?? "-"}</td>

                                                <td>{item.taxCollectorName || "-"}</td>

                                                <td>{item.taxReceiptNo || "-"}</td>

                                                <td className="font-semibold">
                                                    ৳ {formatAmount(item.receivedTaxAmount)}
                                                </td>

                                                <td>{item.taxType || "-"}</td>

                                                <td>{item.billPayee || "-"}</td>

                                                <td>{item.billNo || "-"}</td>

                                                <td>
                                                    ৳ {formatAmount(item.billAmount)}
                                                </td>

                                                <td>{item.chequeNo || "-"}</td>

                                                <td>
                                                    ৳ {formatAmount(item.chequeAmount)}
                                                </td>
                                                <td></td>
                                                <td>{item.remarks || "-"}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="13" className="text-center py-8">
                                                কোনো লেনদেন পাওয়া যায়নি
                                            </td>
                                        </tr>
                                    )}

                                </tbody>

                                {records.length > 0 && (
                                    <tfoot>
                                        <tr className="font-bold">
                                            <td colSpan="5" className="text-right">
                                                মোট:
                                            </td>

                                            <td>
                                                ৳ {formatAmount(
                                                    summary.totalReceivedTaxAmount
                                                )}
                                            </td>

                                            <td colSpan="3"></td>

                                            <td>
                                                ৳ {formatAmount(summary.totalBillAmount)}
                                            </td>

                                            <td></td>

                                            <td>
                                                ৳ {formatAmount(summary.totalChequeAmount)}
                                            </td>
                                            <td>
                                                স্থিতি:= ৳ {formatAmount(summary.totalReceivedTaxAmount - summary.totalChequeAmount)}
                                            </td>
                                        </tr>
                                    </tfoot>
                                )}

                            </table>

                        </div>
                    )}

                </div>

            </div>

        </div>
    );
};

export default LoadCashbookStatement;
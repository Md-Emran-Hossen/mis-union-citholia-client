import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = import.meta.env.VITE_API_URL;

const DownloadBeneficiaries = () => {

     const [beneficiaries, setBeneficiaries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [downloading, setDownloading] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Fetch Beneficiaries Data
    useEffect(() => {
        const fetchBeneficiaries = async () => {
            try {
                setLoading(true);

                const response = await axios.get(
                    `${API_URL}/filter-beneficiaries-data`,
                    {
                        params: {
                            fiscalYearId: selectedFiscalYearId,
                        },
                    }
                );

                const data = Array.isArray(response.data)
                    ? response.data
                    : response.data.beneficiaries || [];

                setBeneficiaries(data);
                setCurrentPage(1);

            } catch (error) {
                console.error(error);
                toast.error("উপকারভোগীর তথ্য লোড করা যায়নি!");
                setBeneficiaries([]);
            } finally {
                setLoading(false);
            }
        };

        if (selectedFiscalYearId) {
            fetchBeneficiaries();
        } else {
            setBeneficiaries([]);
        }
    }, [selectedFiscalYearId]);

    // Download Excel
    const handleDownloadExcel = async () => {
        try {
            setDownloading(true);

            const response = await axios.get(
                `${API_URL}/download-beneficiaries-excel`,
                {
                    params: {
                        fiscalYearId: selectedFiscalYearId,
                    },
                    responseType: "blob",
                }
            );

            const blob = new Blob([response.data], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;

            link.download = "beneficiaries.xlsx";

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);

            toast.success("Excel ফাইল ডাউনলোড সফল হয়েছে!");

        } catch (error) {
            console.error("Excel Download Error:", error);
            toast.error("Excel ফাইল ডাউনলোড করা যায়নি!");
        } finally {
            setDownloading(false);
        }
    };

    // Pagination
    const totalPages = Math.ceil(
        beneficiaries.length / itemsPerPage
    );

    const startIndex = (currentPage - 1) * itemsPerPage;

    const currentBeneficiaries = beneficiaries.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    useEffect(() => {
        if (totalPages > 0 && currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    return (
        <div className="container mx-auto p-4">

            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-3 mb-4">

                <div>
                    <h2 className="text-xl font-bold">
                        উপকারভোগীদের তালিকা
                    </h2>

                    <p className="text-sm text-gray-500">
                        মোট উপকারভোগী: {beneficiaries.length} জন
                    </p>
                </div>

                {/* Excel Download Button */}
                <button
                    onClick={handleDownloadExcel}
                    disabled={
                        downloading ||
                        loading ||
                        beneficiaries.length === 0
                    }
                    className="btn btn-success text-white"
                >
                    {downloading ? (
                        "Downloading..."
                    ) : (
                        <>
                            <i className="fa-solid fa-file-excel mr-2"></i>
                            Download Excel
                        </>
                    )}
                </button>

            </div>

            {/* Beneficiaries Table */}
            <div className="overflow-x-auto bg-white rounded-lg shadow">

                <table className="table table-zebra w-full">

                    <thead>
                        <tr>
                            <th>ক্রমিক</th>
                            <th>উপকারভোগীর নাম</th>
                            <th>পিতার নাম</th>
                            <th>মাতার নাম</th>
                            <th>ভাতার নাম</th>
                            <th>লিঙ্গ</th>
                            <th>ওয়ার্ড</th>
                            <th>গ্রাম</th>
                            <th>মোবাইল</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading ? (
                            <tr>
                                <td colSpan="9" className="text-center py-8">
                                    Loading...
                                </td>
                            </tr>
                        ) : currentBeneficiaries.length > 0 ? (

                            currentBeneficiaries.map((item, index) => (
                                <tr key={item._id || index}>

                                    <td>
                                        {startIndex + index + 1}
                                    </td>

                                    <td>{item.beneficiaryName || ""}</td>

                                    <td>{item.fatherName || ""}</td>

                                    <td>{item.motherName || ""}</td>

                                    <td>{item.benefitsName || ""}</td>

                                    <td>{item.gender || ""}</td>

                                    <td>{item.ward || ""}</td>

                                    <td>{item.village || ""}</td>

                                    <td>{item.mobileNo || ""}</td>

                                </tr>
                            ))

                        ) : (
                            <tr>
                                <td colSpan="9" className="text-center py-8">
                                    কোনো উপকারভোগীর তথ্য পাওয়া যায়নি।
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

            {/* Pagination */}
            {!loading && totalPages > 1 && (
                <div className="flex justify-center items-center gap-3 mt-5">

                    <button
                        className="btn btn-sm btn-outline"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                    >
                        Previous
                    </button>

                    <span className="font-semibold">
                        Page {currentPage} of {totalPages}
                    </span>

                    <button
                        className="btn btn-sm btn-outline"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                    >
                        Next
                    </button>

                </div>
            )}

        </div>
    );
};


export default DownloadBeneficiaries;
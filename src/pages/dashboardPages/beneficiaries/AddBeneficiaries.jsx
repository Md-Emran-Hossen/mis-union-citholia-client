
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
import { FaEye } from 'react-icons/fa6'

// const API_URL = "http://localhost:5000";
const API_URL = import.meta.env.VITE_API_URL;

const AddBeneficiaries = () => {
  const revalidator = useRevalidator();
  const loadedBeneficiaries = useLoaderData();
  const loadedFiscalYears = useLoaderData();

  const [beneficiaries, setBeneficiaries] = useState([]);
  const [benefits, setBenefits] = useState([]);
  const [fiscalyears, setFiscalYears] = useState([]);

  const [fiscalYearId, setFiscalYearId] = useState("");
  const [benefitsId, setBenefitsId] = useState("");
  const [excelFile, setExcelFile] = useState(null);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalBeneficiaries, setTotalBeneficiaries] = useState(0);

  const limit = 10;

  // Load beneficiaries with pagination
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
          "Beneficiary Loading Error:",
          error
        );

        toast.error("Failed to load beneficiaries");
      } finally {
        setDataLoading(false);
      }
    };

    fetchBeneficiaries();
  }, [currentPage, loadedBeneficiaries, loadedFiscalYears]);

  // Load fiscal year dropdown data
  useEffect(() => {
    const fetchFiscalYears = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/fiscalyears`
        );
        setFiscalYears(response.data || []);
      } catch (error) {
        console.error("Fiscal Year Loading Error:", error);
        toast.error("Failed to load fiscal years");
      }
    };
    fetchFiscalYears();
  }, []);

  // Load benefit dropdown data
  useEffect(() => {
    const fetchBenefits = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/benefits`
        );

        setBenefits(response.data || []);
      } catch (error) {
        console.error("Benefit Loading Error:", error);
        toast.error("Failed to load benefits");
      }
    };
    fetchBenefits();
  }, []);

  // Excel Upload Function
  // const handleUpload = async (e) => {
  //   e.preventDefault();

  //   if (!fiscalYearId) {
  //     setMessage("Please select a Fiscal Year");
  //     return;
  //   }

  //   if (!benefitsId) {
  //     setMessage("Please select a Benefit");
  //     return;
  //   }

  //   if (!excelFile) {
  //     setMessage("Please select an Excel file");
  //     return;
  //   }

  //   const formData = new FormData();

  //   formData.append("fiscalYearId", fiscalYearId);
  //   formData.append("benefitsId", benefitsId);
  //   formData.append("excelFile", excelFile);

  //   try {
  //     setLoading(true);
  //     setMessage("");

  //     const response = await axios.post(
  //       `${API_URL}/upload-excel`,
  //       formData
  //     );

  //     setMessage(
  //       `${response.data.message}. Total Rows: ${response.data.insertedCount
  //       }`
  //     );

  //     toast.success("Excel uploaded successfully");

  //     setExcelFile(null);
  //     setFiscalYearId("");
  //     setBenefitsId("");

  //     e.target.reset();

  //     // Return to first page after uploading
  //     setCurrentPage(1);

  //     // Revalidate React Router loader
  //     revalidator.revalidate();
  //   } catch (error) {
  //     console.error("Excel Upload Error:", error);

  //     const errorMessage =
  //       error.response?.data?.message ||
  //       "Upload Failed";

  //     setMessage(errorMessage);
  //     toast.error(errorMessage);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleUpload = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    if (!fiscalYearId) {
      setMessage("অনুগ্রহ করে একটি অর্থবছর নির্বাচন করুন");
      return;
    }

    if (!benefitsId) {
      setMessage("অনুগ্রহ করে উপকারের ধরন নির্বাচন করুন");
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
        "beneficiaryName",
        "fatherName",
        "motherName",
        "gender",
        "spouse",
        "holdingNo",
        "ward",
        "village",
        "identificationNumber",
        "dob",
        "mobileNo",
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

      formData.append("fiscalYearId", fiscalYearId);
      formData.append("benefitsId", benefitsId);
      formData.append("excelFile", excelFile);

      // Upload Excel file
      const response = await axios.post(
        `${API_URL}/upload-beneficiary-excel`,
        formData
      );

      setMessage(
        `${response.data.message}. Total Rows: ${response.data.insertedCount}`
      );

      toast.success("এক্সেল সফলভাবে আপলোড করা হয়েছে");

      // Reset form
      setExcelFile(null);
      setFiscalYearId("");
      setBenefitsId("");

      form.reset();

      // Return to first page
      setCurrentPage(1);

      // Refresh data
      revalidator.revalidate();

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

  // Delete Beneficiary
  const handleDelete = async (_id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this beneficiary?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${API_URL}/beneficiary/${_id}`
      );

      toast.success("Beneficiary deleted successfully");

      // Refresh current page
      revalidator.revalidate();

      // If the last record on the page was deleted,
      // move to the previous page
      if (
        beneficiaries.length === 1 &&
        currentPage > 1
      ) {
        setCurrentPage((prev) => prev - 1);
      } else {
        // Trigger data reload
        setCurrentPage((prev) => prev);
      }
    } catch (error) {
      console.error("Delete Error:", error);

      toast.error(
        error.response?.data?.message ||
        "Failed to delete beneficiary"
      );
    }
  };

  return (
    <>
      {/* Excel Upload Section */}
      <div className="max-w-xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-5">
          এক্সেল ফাইল আপলোড সিস্টেম
        </h1>

        <form onSubmit={handleUpload}>

          <label className="block mb-2 font-semibold">
            অর্থবছর বাছাই করুন
          </label>

          <select
            className="select select-bordered w-full mb-5"
            value={fiscalYearId}
            onChange={(e) =>
              setFiscalYearId(e.target.value)
            }
          >
            <option value="">অর্থবছর</option>

            {fiscalyears.map((fiscalyear) => (
              <option
                key={fiscalyear._id}
                value={fiscalyear._id}
              >
                {fiscalyear.fiscalYear}
              </option>
            ))}
          </select>

          <label className="block mb-2 font-semibold">
            উপকারের নাম বাছাই করুন
          </label>

          <select
            className="select select-bordered w-full mb-5"
            value={benefitsId}
            onChange={(e) =>
              setBenefitsId(e.target.value)
            }
          >
            <option value="">উপকারের নাম</option>

            {benefits.map((benefit) => (
              <option
                key={benefit._id}
                value={benefit._id}
              >
                {benefit.benefitsName}
              </option>
            ))}
          </select>

          <label className="block mb-2 font-semibold">
            <h4> এক্সেল ফাইল বাছাই করুন </h4>
            <span className="text-red-600 text-xs font-bold">আপলোডের পূর্বে এক্সেল শীটের কলাম ঠিক রাখুন। স্টারযুক্ত কলামে অবশ্যই তথ্য প্রদান করুন। </span>
            <span className="text-green-600 text-xs font-bold">
              (beneficiaryName*, &nbsp; fatherName, &nbsp; motherName, &nbsp; gender*, &nbsp; spouse, &nbsp; holdingNo, &nbsp; ward,
              &nbsp; village, &nbsp; identificationNumber*, &nbsp; dob*, &nbsp; mobileNo*)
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
              benefits.length === 0
            }
            className="btn btn-primary w-full"
          >
            {loading
              ? "Uploading..."
              : "আপলোড এক্সেল ফাইল"}
          </button>
        </form>

        {message && (
          <p className="mt-4 font-semibold">
            {message}
          </p>
        )}
      </div>

      {/* Beneficiary Table */}
      <div className="mt-14 mx-2 my-5">
        <div className="flex flex-wrap justify-center items-center gap-4 mb-10">
          <h1 className="text-3xl font-bold text-center">
            মোট উপকারভোগী:{" "}
            {toBN(totalBeneficiaries)}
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
      </div>
    </>
  );
};

export default AddBeneficiaries;

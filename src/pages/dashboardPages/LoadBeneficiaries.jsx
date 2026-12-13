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

const LoadBeneficiaries = () => {
  const revalidator = useRevalidator();
  const loaderData = useLoaderData();
  const loadedBeneficiaries = loaderData.beneficiaries;
  const loadedFiscalYears = loaderData.fiscalyears;

  const [beneficiaries, setBeneficiaries] = useState([]);
  const [benefits, setBenefits] = useState([]);
  const [fiscalyears, setFiscalYears] = useState([]);

  //   const [fiscalYearId, setFiscalYearId] = useState("");
  //   const [benefitsId, setBenefitsId] = useState("");

  const [refresh, setRefresh] = useState(false);

  const [filters, setFilters] = useState({
    fiscalYearId: "",
    benefitsId: "",
    identificationNumber: "",
    mobileNo: "",
  });


  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalBeneficiaries, setTotalBeneficiaries] = useState(0);
  const [formData, setFormData] = useState({
    fiscalYear: '',
    benefitsName: '',
    identificationNumber: '',
  });

  const limit = 10;

  useEffect(() => {
    const fetchBeneficiaries = async () => {
      try {
        setDataLoading(true);

        const response = await axios.get(
          `${API_URL}/filter-beneficiaries-data`,
          {
            params: {
              page: currentPage,
              limit,
              fiscalYearId: filters.fiscalYearId,
              benefitsId: filters.benefitsId,
              identificationNumber:
                filters.identificationNumber,
              mobileNo: filters.mobileNo,
            },
          }
        );

        const data = response.data;

        setBeneficiaries(data.beneficiaries || []);
        setTotalPages(data.totalPages || 0);
        setTotalBeneficiaries(
          data.totalBeneficiaries || 0
        );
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

  // Delete Beneficiary
  const handleDelete = async (_id) => {
    const confirmDelete = window.confirm(
      "আপনি কি নিশ্চিত যে আপনি এই উপকারভোগীর তথ্য মুছে ফেলতে চান?"
    );

    if (!confirmDelete) return;

    try {
      const response = await axios.delete(
        `${API_URL}/beneficiary/${_id}`
      );

      if (response.status === 200) {

        toast.success(
          "উপকারভোগীর তথ্য সফলভাবে মুছে ফেলা হয়েছে"
        );

        // Last record on current page deleted
        if (
          beneficiaries.length === 1 &&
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
        "Failed to delete beneficiary"
      );
    }
  };


  const downloadBeneficiariesExcel = () => {
    try {
      const fiscalYearId = filters.fiscalYearId || "";

      const downloadUrl =
        //  `http://localhost:5000/download-beneficiaries-excel` +
        `${API_URL}/download-beneficiaries-excel` +
        `?fiscalYearId=${encodeURIComponent(fiscalYearId)}`;

      // Direct browser download
      const link = document.createElement("a");

      link.href = downloadUrl;
      link.download = "beneficiaries.xlsx";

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
          উপকারভোগীর তালিকা
        </h1>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-4"
        >
          {/* Fiscal Year Filter */}
          <div>
            <label className="block mb-2 font-semibold">
              অর্থবছর বাছাই করুন
            </label>

            <select
              name="fiscalYearId"
              className="select select-bordered w-full"
              value={filters.fiscalYearId}
              onChange={handleFilterChange}
            >
              <option value="">সকল অর্থবছর</option>

              {fiscalyears.map((fiscalyear) => (
                <option
                  key={fiscalyear._id}
                  value={fiscalyear._id}
                >
                  {fiscalyear.fiscalYear}
                </option>
              ))}
            </select>
          </div>

          {/* Benefits Filter */}
          <div>
            <label className="block mb-2 font-semibold">
              উপকারের নাম বাছাই করুন
            </label>

            <select
              name="benefitsId"
              className="select select-bordered w-full"
              value={filters.benefitsId}
              onChange={handleFilterChange}
            >
              <option value="">সকল ভাতার নাম</option>

              {benefits.map((benefit) => (
                <option
                  key={benefit._id}
                  value={benefit._id}
                >
                  {benefit.benefitsName}
                </option>
              ))}
            </select>
          </div>

          {/* Identification Number */}
          <div>
            <label className="block mb-2 font-semibold">
              পরিচিতি নম্বর
            </label>

            <input
              type="text"
              name="identificationNumber"
              value={filters.identificationNumber}
              onChange={handleFilterChange}
              placeholder="পরিচিতি নম্বর লিখুন"
              className="input input-bordered w-full"
            />
          </div>

          {/* Mobile Number */}
          <div>
            <label className="block mb-2 font-semibold">
              মোবাইল নম্বর
            </label>

            <input
              type="text"
              name="mobileNo"
              value={filters.mobileNo}
              onChange={handleFilterChange}
              placeholder="মোবাইল নম্বর লিখুন"
              className="input input-bordered w-full"
            />
          </div>

          {/* Reset Filters */}
          <button
            type="button"
            className="btn btn-outline w-full"
            onClick={() => {
              setFilters({
                fiscalYearId: "",
                benefitsId: "",
                identificationNumber: "",
                mobileNo: "",
              });

              setCurrentPage(1);
            }}
          >
            সকল তথ্য দেখুন
          </button>
        </form>
      </div>

      {/* Beneficiary Table */}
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
            {/* Total Beneficiaries */}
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
                মোট উপকারভোগী:
                <span className="text-green-700 ml-2">
                  {toBN(totalBeneficiaries)}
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
                onClick={downloadBeneficiariesExcel}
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
                        <Link to={`/dashboard/beneficiary/${beneficiary._id}`}>
                          <button className="btn btn-outline btn-accent m-1">
                            <HiPencilAlt /> সংশোধন
                          </button>
                        </Link>

                        <button
                          onClick={() =>
                            handleDelete(
                              beneficiary._id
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

export default LoadBeneficiaries;
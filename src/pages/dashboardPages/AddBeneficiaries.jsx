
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

// const API_URL = "http://localhost:5000";
const API_URL = import.meta.env.VITE_API_URL;

console.log("API URL:= ",API_URL);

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
  const handleUpload = async (e) => {
    e.preventDefault();

     if (!fiscalYearId) {
      setMessage("Please select a Fiscal Year");
      return;
    }

    if (!benefitsId) {
      setMessage("Please select a Benefit");
      return;
    }

    if (!excelFile) {
      setMessage("Please select an Excel file");
      return;
    }

    const formData = new FormData();

    formData.append("fiscalYearId", fiscalYearId);
    formData.append("benefitsId", benefitsId);
    formData.append("excelFile", excelFile);

    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post(
        `${API_URL}/upload-excel`,
        formData
      );

      setMessage(
        `${response.data.message}. Total Rows: ${
          response.data.insertedCount
        }`
      );

      toast.success("Excel uploaded successfully");

      setExcelFile(null);
      setFiscalYearId("");
      setBenefitsId("");

      e.target.reset();

      // Return to first page after uploading
      setCurrentPage(1);

      // Revalidate React Router loader
      revalidator.revalidate();
    } catch (error) {
      console.error("Excel Upload Error:", error);

      const errorMessage =
        error.response?.data?.message ||
        "Upload Failed";

      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Delete Beneficiary
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this beneficiary?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${API_URL}/beneficiaries/${_id}`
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
          Excel Upload System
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
            Select Excel File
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
              : "Upload Excel"}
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

        <div className="overflow-x-auto">
          <table className="table table-xs">
            <thead>
              <tr className="bg-green-50 font-bold text-xl">
                <th>ক্রম</th>
                <th>উপকারভোগীর নাম</th>
                <th>পিতা</th>
                <th>মাতা</th>
                <th>হোল্ডিং নং</th>
                <th>গ্রাম</th>
                <th>পরিচিতি নম্বর</th>
                <th>মোবাইল</th>
                <th>ভাতার নাম</th>
                <th>অর্থবছর</th>
                <th>কার্যক্রম</th>
              </tr>
            </thead>

            <tbody>
              {dataLoading ? (
                <tr>
                  <td colSpan="10" className="text-center">
                    Loading...
                  </td>
                </tr>
              ) : beneficiaries.length === 0 ? (
                <tr>
                  <td colSpan="10" className="text-center">
                    No beneficiaries found
                  </td>
                </tr>
              ) : (
                beneficiaries.map(
                  (beneficiary, index) => (
                    <tr
                      key={beneficiary._id}
                      className="hover:bg-gray-100 text-xl"
                    >
                      <td>
                        {toBN(
                          (currentPage - 1) * limit +
                            index +
                            1
                        )}
                      </td>

                      <td>
                        {beneficiary.beneficiaryName}
                      </td>

                      <td>{beneficiary.fatherName}</td>

                      <td>{beneficiary.motherName}</td>

                      <td>{beneficiary.holdingNo}</td>

                      <td>{beneficiary.Village}</td>

                      <td>
                        {
                          beneficiary.identificationNumber
                        }
                      </td>

                      <td>{beneficiary.MobileNo}</td>

                      <td>
                        {beneficiary.benefitsName}
                      </td>
                      <td>
                        {beneficiary.fiscalYear}
                      </td>

                      <td>
                        <button
                          onClick={() =>
                            handleDelete(
                              beneficiary._id
                            )
                          }
                          className="btn btn-outline btn-error m-1"
                        >
                          <MdDelete />
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                )
              )}
            </tbody>
          </table>
        </div>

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

export default AddBeneficiaries;

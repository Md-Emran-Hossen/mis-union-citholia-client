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

const API_URL = import.meta.env.VITE_API_URL;

const AddProjects = () => {

  const revalidator = useRevalidator();
  const loadedProjects = useLoaderData();
  const loadedFiscalYears = useLoaderData();

  const [projects, setProjects] = useState([]);
  const [projecttypes, setProjecttypes] = useState([]);
  const [fiscalyears, setFiscalYears] = useState([]);

  const [fiscalYearId, setFiscalYearId] = useState("");
  const [projectsTypeId, setProjectsTypeId] = useState("");
  const [excelFile, setExcelFile] = useState(null);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalProjects, setTotalProjects] = useState(0);

  const limit = 10;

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
          "Projects info Loading Error:",
          error
        );

        toast.error("Failed to load projects");
      } finally {
        setDataLoading(false);
      }
    };

    fetchProjects();
  }, [currentPage, loadedProjects, loadedFiscalYears]);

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

  // Load Project Type dropdown data
  useEffect(() => {
    const fetchProjectTypes = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/projecttypes`
        );

        setProjecttypes(response.data || []);
      } catch (error) {
        console.error("প্রজেক্টের ধরন লোডিং ত্রুটি:", error);
        toast.error("প্রকল্প তালিকা লোড করতে ব্যর্থ হয়েছে");
      }
    };
    fetchProjectTypes();
  }, []);


  // Excel Upload Function
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!fiscalYearId) {
      setMessage("অনুগ্রহ করে একটি অর্থবছর নির্বাচন করুন");
      return;
    }

    if (!projectsTypeId) {
      setMessage("অনুগ্রহ করে প্রকল্পের ধরন নির্বাচন করুন");
      return;
    }

    if (!excelFile) {
      setMessage("অনুগ্রহ করে একটি এক্সেল (Excel) ফাইল নির্বাচন করুন");
      return;
    }

    const formData = new FormData();
    formData.append("fiscalYearId", fiscalYearId);
    formData.append("projectsTypeId", projectsTypeId);
    formData.append("excelFile", excelFile);

    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post(
        `${API_URL}/upload-projects-excel`,
        formData
      );

      setMessage(
        `${response.data.message}. Total Rows: ${response.data.insertedCount
        }`
      );

      toast.success("এক্সেল সফলভাবে আপলোড করা হয়েছে");

      setExcelFile(null);
      setFiscalYearId("");
      setProjectsTypeId("");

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

  // Delete Projects Info
  const handleDelete = async (_id) => {
    const confirmDelete = window.confirm(
      "আপনি কি এই প্রকল্পের ডেটা মুছে ফেলতে চান?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${API_URL}/project/${_id}`
      );

      toast.success("প্রকল্পের ডেটা সফলভাবে মুছে ফেলা হয়েছে");

      // Refresh current page
      revalidator.revalidate();

      // If the last record on the page was deleted,
      // move to the previous page
      if (
        projects.length === 1 &&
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
        "প্রজেক্ট ডেটা মুছে ফেলা সম্ভব হয়নি"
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
            প্রকল্পের নাম বাছাই করুন
          </label>

          <select
            className="select select-bordered w-full mb-5"
            value={projectsTypeId}
            onChange={(e) =>
              setProjectsTypeId(e.target.value)
            }
          >
            <option value="">প্রকল্পের ধরন</option>

            {projecttypes.map((projecttype) => (
              <option
                key={projecttype._id}
                value={projecttype._id}
              >
                {projecttype.projectTypes}
              </option>
            ))}
          </select>

          <label className="block mb-2 font-semibold">
            ফাইল বাছাই করুন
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
              projecttypes.length === 0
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

export default AddProjects;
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


const API_URL = import.meta.env.VITE_API_URL;

const LoadProjects = () => {

  const revalidator = useRevalidator();
  const loaderData = useLoaderData();
  const loadedProjects = loaderData.projects;
  const loadedFiscalYears = loaderData.fiscalyears;

  const [projects, setProjects] = useState([]);
  const [projectTypes, setProjectTypes] = useState([]);
  const [fiscalyears, setFiscalYears] = useState([]);

  const [refresh, setRefresh] = useState(false);

  const [filters, setFilters] = useState({
    fiscalYearId: "",
    projectsTypeId: "",
    projectsName: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalProjects, setTotalProjects] = useState(0);
  const [formData, setFormData] = useState({
    fiscalYear: '',
    projectTypes: '',
    projectsName: '',
  });

  const limit = 10;

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setDataLoading(true);

        const response = await axios.get(
          `${API_URL}/filter-projects-data`,
          {
            params: {
              page: currentPage,
              limit,
              fiscalYearId: filters.fiscalYearId,
              projectsTypeId: filters.projectsTypeId,
              projectsName: filters.projectsName,
            },
          }
        );

        const data = response.data;

        setProjects(data.projects || []);
        setTotalPages(data.totalPages || 0);
        setTotalProjects(data.totalProjects || 0);
      } catch (error) {
        console.error(
          "উপকারভোগী ডেটা লোডিং ত্রুটি:",
          error
        );

        toast.error("প্রকল্প তালিকা লোডিং ত্রুটি");
      } finally {
        setDataLoading(false);
      }
    };

    fetchProjects();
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
        console.error("অর্থবছর লোডিং সমস্যা:", error);
        toast.error("অর্থবছর লোড করা সম্ভব হয়নি");
      }
    };
    fetchFiscalYears();
  }, []);

  // Load project type dropdown data
  useEffect(() => {
    const fetchProjectTypes = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/projecttypes`
        );

        setProjectTypes(response.data || []);
      } catch (error) {
        console.error("প্রকল্পের ধরন লোডিং সমস্যা:", error);
        toast.error("প্রকল্পের ধরন লোড করা সম্ভব হয়নি");
      }
    };
    fetchProjectTypes();
  }, []);

  // Delete Project
  const handleDelete = async (_id) => {
    const confirmDelete = window.confirm(
      "আপনি কি নিশ্চিত যে আপনি এই প্রকল্পটি মুছে ফেলতে চান?"
    );

    if (!confirmDelete) return;

    try {
      const response = await axios.delete(
        `${API_URL}/project/${_id}`
      );

      if (response.status === 200) {

        toast.success(
          "প্রকল্পের তথ্য সফলভাবে মুছে ফেলা হয়েছে"
        );

        // Last record on current page deleted
        if (
          projects.length === 1 &&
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
        "প্রকল্পের তথ্য মুছে ফেলা সম্ভব হয়নি"
      );
    }
  };

  //Excel download
  const downloadProjectsExcel = () => {
    try {
      const fiscalYearId = filters.fiscalYearId || "";

      const downloadUrl =
        //  `http://localhost:5000/download-projects-excel` +
        `${API_URL}/download-projects-excel` +
        `?fiscalYearId=${encodeURIComponent(fiscalYearId)}`;

      // Direct browser download
      const link = document.createElement("a");

      link.href = downloadUrl;
      link.download = "projects.xlsx";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("ফাইল ডাউনলোড শুরু হয়েছে!");

    } catch (error) {
      console.error("Excel Download Error:", error);
      toast.error("ফাইল ডাউনলোড করা যায়নি!");
    }
  };

  return (
    <>
      <div className="max-w-xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-5">
          প্রকল্পের তালিকা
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
              <option value="">অর্থবছর বাছাই করুন</option>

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
              প্রকল্পের ধরন বাছাই করুন
            </label>

            <select
              name="projectsTypeId"
              className="select select-bordered w-full"
              value={filters.projectsTypeId}
              onChange={handleFilterChange}
            >
              <option value="">প্রকল্পের ধরন বাছাই করুন</option>

              {projectTypes.map((projectType) => (
                <option
                  key={projectType._id}
                  value={projectType._id}
                >
                  {projectType.projectTypes}
                </option>
              ))}
            </select>
          </div>

          {/* Projects Name */}
          <div>
            <label className="block mb-2 font-semibold">
              প্রকল্পের নাম
            </label>

            <input
              type="text"
              name="projectsName"
              value={filters.projectsName}
              onChange={handleFilterChange}
              placeholder="প্রকল্পের নাম লিখুন"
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
                projectsTypeId: "",
                projectsName: "",
              });

              setCurrentPage(1);
            }}
          >
            সকল তথ্য দেখুন
          </button>
        </form>
      </div>

      {/* Projects Table */}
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
            {/* Total Projects */}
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
                মোট প্রকল্প:
                <span className="text-green-700 ml-2">
                  {toBN(totalProjects)}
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
                onClick={downloadProjectsExcel}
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
                        <Link to={`/dashboard/project/${project._id}`}>
                          <button className="btn btn-outline btn-accent m-1">
                            <HiPencilAlt /> সংশোধন
                          </button>
                        </Link>

                        <button
                          onClick={() =>
                            handleDelete(
                              project._id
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

export default LoadProjects;
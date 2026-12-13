import { createBrowserRouter } from "react-router";
import HomeLayout from "../layout/HomeLayout";
import HomePage from "../pages/HomePage";
import PublicPage from "../pages/PublicPage";
import PrivatePage from "../pages/PrivatePage";
import LoginPage from "../pages/LoginPage";
import PrivateRoute from "./PrivateRoute";
import DashboardLayout from "../layout/DashboardLayout";
import RegisterPage from "../pages/RegisterPage";
import AllUsers from "../pages/dashboardPages/AllUsers";
import Profile from "../pages/dashboardPages/Profile";
import Messages from "../pages/dashboardPages/Messages";
import CreateMessage from "../pages/dashboardPages/CreateMessages";
import MessageDetails from "../pages/dashboardPages/MessageDetails";

import AddBenefits from "../pages/dashboardPages/AddBenefits";
import AddBeneficiaries from "../pages/dashboardPages/AddBeneficiaries";
import AddProjectTypes from "../pages/dashboardPages/AddProjectTypes";
import LoadBeneficiaries from "../pages/dashboardPages/LoadBeneficiaries";
import LoadProjects from "../pages/dashboardPages/LoadProjects";
import LoadBenefits from "../pages/dashboardPages/LoadBenefits";
import AddFiscalYear from "../pages/dashboardPages/AddFiscalYear";
import AddProjects from "../pages/dashboardPages/AddProjects";
import Dashboard from "../pages/dashboardPages/Dashboard";
import UpdateBeneficiaries from "../pages/dashboardPages/UpdateBeneficiaries";
import LoadBeneficiaryGetByID from "../pages/dashboardPages/LoadBeneficiaryGetByID";
import UpdateFiscalYear from "../pages/dashboardPages/UpdateFiscalYear";
import UpdateBenefits from "../pages/dashboardPages/UpdateBenefits";
import UpdateProjectTypes from "../pages/dashboardPages/UpdateProjectTypes";
import UpdateProjects from "../pages/dashboardPages/UpdateProjects";
import LoadProjectGetByID from "../pages/dashboardPages/LoadProjectGetByID";
import AddSingleProjects from "../pages/dashboardPages/AddSingleProjects";
import AddSingleBeneficiaries from "../pages/dashboardPages/AddSingleBeneficiaries";
// import DownloadBeneficiaries from "../pages/dashboardPages/DownloadBeneficiaries";


const API_URL = import.meta.env.VITE_API_URL;

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/public",
        element: <PublicPage />,
      },
      {
        path: "/private",
        element: (
          <PrivateRoute>
            <PrivatePage />
          </PrivateRoute>
        ),
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      {
        path: "",
        element: <Dashboard />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "allUsers",
        element: <AllUsers />,
      },
      {
        path: "addFiscalYear",
        element: <AddFiscalYear />,
        loader: () => fetch(`${API_URL}/fiscalYears`),
      },
      {
        //Load Fiscal Year get by id,
        path: "/dashboard/fiscalYear/:id",
        element: <UpdateFiscalYear />,
        loader: ({ params }) => fetch(`${API_URL}/fiscalYear/${params.id}`),
      },
      {
        path: "addBenefits",
        element: <AddBenefits />,
        loader: () => fetch(`${API_URL}/benefits`),
      },
      {
        //Load Benefit Year get by id,
        path: "/dashboard/benefit/:id",
        element: <UpdateBenefits />,
        loader: ({ params }) => fetch(`${API_URL}/benefit/${params.id}`),
      },
      {
        path: "addBeneficiaries",
        element: <AddBeneficiaries />,
        loader: () => fetch(`${API_URL}/beneficiaries-data`),
      },
      {
        path: "addSingleBeneficiaries",
        element: <AddSingleBeneficiaries />,
        loader: () => fetch(`${API_URL}/beneficiaries-data`),
      },
      // {
      //   // Download Beneficiaries data 
      //   path: "downloadBeneficiaries",
      //   element: <DownloadBeneficiaries />,
      //   loader: () => fetch(`${API_URL}/download-beneficiaries-excel`),
      // },

      {
        path: "addProjectTypes",
        element: <AddProjectTypes />,
        loader: () => fetch(`${API_URL}/projectTypes`),
      },
      {
        //Load Project Type Get By Id,
        path: "/dashboard/projectType/:id",
        element: <UpdateProjectTypes />,
        loader: ({ params }) => fetch(`${API_URL}/projectType/${params.id}`),
      },
      {
        path: "addProjects",
        element: <AddProjects />,
        loader: () => fetch(`${API_URL}/projects`),
      },
      {
        path: "addSingleProjects",
        element: <AddSingleProjects />,
        loader: () => fetch(`${API_URL}/projects`),
      },
      {
        //Load Project Get By Id,
        path: "/dashboard/loadProject/:id",
        element: <LoadProjectGetByID />,
        loader: ({ params }) => fetch(`${API_URL}/project/${params.id}`),
      },
      {
        //Load Project Data Get By Id,
        path: "/dashboard/project/:id",
        element: <UpdateProjects />,
        loader: ({ params }) => fetch(`${API_URL}/project/${params.id}`),
      },
      {
        path: "loadBenefits",
        element: <LoadBenefits />,
        // loader: () => fetch("http://localhost:5000/benefits"),
      },
      {
        //  Update beneficiary,
        path: "/dashboard/beneficiary/:id",
        element: <UpdateBeneficiaries />,
        loader: ({ params }) => fetch(`${API_URL}/beneficiary/${params.id}`),
      },
      {
        //Load Beneficiary Get By Id,
        path: "/dashboard/loadBeneficiary/:id",
        element: <LoadBeneficiaryGetByID />,
        loader: ({ params }) => fetch(`${API_URL}/beneficiary/${params.id}`),
      },
      {
        path: "loadBeneficiaries",
        element: <LoadBeneficiaries />,
        loader: () => fetch(`${API_URL}/filter-beneficiaries-data`),
      },
      {
        path: "loadProjects",
        element: <LoadProjects />,
        loader: () => fetch(`${API_URL}/filter-projects-data`),
      },
      {
        path: "messages",
        element: <Messages />,
      },
      {
        path: "messages/:id",
        element: <MessageDetails />,
      },
      {
        path: "createMessage",
        element: <CreateMessage />,
      },
    ],
  },
]);

export default router;

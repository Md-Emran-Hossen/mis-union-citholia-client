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
import AddYear from "../pages/dashboardPages/cashbookPages/AddYear";
import UpdateYear from "../pages/dashboardPages/cashbookPages/UpdateYear";
import AddMonths from "../pages/dashboardPages/cashbookPages/AddMonths";
import UpdateMonth from "../pages/dashboardPages/cashbookPages/UpdateMonth";
import AddMonthlyIncome from "../pages/dashboardPages/cashbookPages/AddMonthlyIncome";
import AddMonthlyExpense from "../pages/dashboardPages/cashbookPages/AddMonthlyExpense";
import LoadMonthlyIncome from "../pages/dashboardPages/cashbookPages/LoadMonthlyIncome";
import LoadMonthlyExpense from "../pages/dashboardPages/cashbookPages/LoadMonthlyExpense";
import UpdateMonthlyIncome from "../pages/dashboardPages/cashbookPages/UpdateMonthlyIncome";
import UpdateMonthlyExpense from "../pages/dashboardPages/cashbookPages/UpdateMonthlyExpense";
import AddCashbookData from "../pages/dashboardPages/cashbookPages/AddCashbookData";
import LoadCashbook from "../pages/dashboardPages/cashbookPages/LoadCashbook";
import UpdateCashbookData from "../pages/dashboardPages/cashbookPages/UpdateCashbookData";
import LoadCashbookStatement from "../pages/dashboardPages/cashbookPages/LoadCashbookStatement";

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
        path: "addYear",
        element: <AddYear />,
        loader: () => fetch(`${API_URL}/years`),
      },
      {
        //Load Year get by id,
        path: "/dashboard/year/:id",
        element: <UpdateYear />,
        loader: ({ params }) => fetch(`${API_URL}/year/${params.id}`),
      },
      {
        path: "addMonth",
        element: <AddMonths />,
        loader: () => fetch(`${API_URL}/months`),
      },
      {
        //Load Month get by id,
        path: "/dashboard/month/:id",
        element: <UpdateMonth />,
        loader: ({ params }) => fetch(`${API_URL}/month/${params.id}`),
      },
      {
        // income
        path: "addMonthlyIncome",
        element: <AddMonthlyIncome />,
        // loader: () => fetch(`${API_URL}/monthly-income-data`),
      },
      {
        // expense
        path: "addMonthlyExpense",
        element: <AddMonthlyExpense />,
        // loader: () => fetch(`${API_URL}/monthly-income-data`),
      },
      {
        path: "loadMonthlyIncome",
        element: <LoadMonthlyIncome />,
        loader: () => fetch(`${API_URL}/filter-monthly-income-data`),
      },
      {
        //Load Income get by id,
        path: "/dashboard/income/:id",
        element: <UpdateMonthlyIncome />,
        loader: ({ params }) => fetch(`${API_URL}/income/${params.id}`),
      },
      {
        path: "loadMonthlyExpense",
        element: <LoadMonthlyExpense />,
        loader: () => fetch(`${API_URL}/filter-monthly-expense-data`),
      },
      {
        //Load Expense get by id,
        path: "/dashboard/expense/:id",
        element: <UpdateMonthlyExpense />,
        loader: ({ params }) => fetch(`${API_URL}/expense/${params.id}`),
      },
      {
        // Cash Book
        path: "addCashBookData",
        element: <AddCashbookData />,
        // loader: () => fetch(`${API_URL}/monthly-income-data`),
      },
      {
        path: "loadCashBook",
        element: <LoadCashbook />,
        loader: () => fetch(`${API_URL}/filter-monthly-cashbook-data`),
      },
       {
        path: "loadCashBookStatement",
        element: <LoadCashbookStatement />,
        loader: () => fetch(`${API_URL}/load-cashbook-statement`),
      },
      {
        //Load Cashbook Data get by id,
        path: "/dashboard/cashbook/:id",
        element: <UpdateCashbookData />,
        loader: ({ params }) => fetch(`${API_URL}/cashbook/${params.id}`),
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

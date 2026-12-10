
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toBN } from "react-en-bn";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

const API_URL = import.meta.env.VITE_API_URL;

// Different colors for Pie Chart sections
const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#8884D8",
    "#FF4560",
    "#775DD0",
    "#26A69A",
    "#F9A825",
    "#546E7A",
    "#EC407A",
    "#7CB342"
];

const Dashboard = () => {

    const [loading, setLoading] = useState(true);

    // Beneficiary States
    const [beneficiaryCategories, setBeneficiaryCategories] = useState([]);
    const [totalBeneficiaries, setTotalBeneficiaries] = useState(0);
    const [uniqueBeneficiaries, setUniqueBeneficiaries] = useState(0);

    // Project States
    const [projectCategories, setProjectCategories] = useState([]);
    const [totalProjects, setTotalProjects] = useState(0);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                // Fetch both APIs simultaneously
                const results = await Promise.allSettled([
                    axios.get(
                        `${API_URL}/api/beneficiaries/dashboard`
                    ),
                    axios.get(
                        `${API_URL}/api/projects/dashboard`
                    )
                ]);

                // Beneficiary Dashboard
                if (results[0].status === "fulfilled") {
                    const data = results[0].value.data;          
                    setBeneficiaryCategories(
                        data.categories || []
                    );
                    setTotalBeneficiaries(
                        data.totalBeneficiaries || 0
                    );
                    setUniqueBeneficiaries(
                        data.uniqueBeneficiaries || 0
                    );

                } else {
                    console.error(
                        "Beneficiary Dashboard Error:",
                        results[0].reason
                    );
                }

                // Project Dashboard
                if (results[1].status === "fulfilled") {

                    const data = results[1].value.data;

                    setProjectCategories(
                        data.categories || []
                    );

                    setTotalProjects(
                        data.totalProjects || 0
                    );

                } else {
                    console.error(
                        "Project Dashboard Error:",
                        results[1].reason
                    );
                }
            } catch (error) {
                console.error("Dashboard Error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboard();
    }, []);


    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-75">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }


    // Reusable Pie Chart Component
    const renderPieChart = (
        data,
        dataKey,
        nameKey,
        unit
    ) => {

        if (!data || data.length === 0) {

            return (
                <div className="flex justify-center items-center h-75 text-gray-500">
                    কোনো ডেটা পাওয়া যায়নি
                </div>
            );
        }

        return (

            <ResponsiveContainer width="100%" height={350}>

                <PieChart>
                    <Pie
                        data={data}
                        dataKey={dataKey}
                        nameKey={nameKey}
                        cx="50%"
                        cy="45%"
                        outerRadius="65%"
                        innerRadius="38%"
                        paddingAngle={3}
                        stroke="white"
                        strokeWidth={2}
                        labelLine={false}
                        label={({ percent }) =>
                            `${(percent * 100).toFixed(1)}%`
                        }
                    >

                        {data.map((entry, index) => (

                            <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                            />
                        ))}

                    </Pie>

                    <Tooltip
                        formatter={(value, name) => [
                            `${toBN(value)} ${unit}`,
                            name
                        ]}
                    />

                    <Legend
                        verticalAlign="bottom"
                        align="center"
                        layout="horizontal"
                        height={55}
                    />

                </PieChart>
            </ResponsiveContainer>
        );
    };


    return (

        <div className="w-full min-w-0 space-y-6 p-2 md:p-4">

            {/* ================= DASHBOARD SUMMARY ================= */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                {/* Total Beneficiaries */}
                <div className="card bg-blue-600 text-white shadow-lg">
                    <div className="card-body p-5">
                        <h3 className="text-base font-semibold">
                            মোট উপকারভোগী
                        </h3>
                        <h2 className="text-3xl font-bold">
                            {toBN(totalBeneficiaries)}
                        </h2>
                    </div>
                </div>

                {/* Unique Beneficiaries */}
                <div className="card bg-green-600 text-white shadow-lg">
                    <div className="card-body p-5">
                        <h3 className="text-base font-semibold">
                            ইউনিক উপকারভোগী
                        </h3>

                        <h2 className="text-3xl font-bold">
                            {toBN(uniqueBeneficiaries)}
                        </h2>
                    </div>
                </div>

                {/* Total Projects */}
                <div className="card bg-purple-600 text-white shadow-lg">
                    <div className="card-body p-5">
                        <h3 className="text-base font-semibold">
                            মোট প্রকল্প
                        </h3>

                        <h2 className="text-3xl font-bold">
                            {toBN(totalProjects)}
                        </h2>
                    </div>
                </div>
            </div>


            {/* ================= PIE CHARTS ================= */}

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">


                {/* BENEFICIARY PIE CHART */}
                <div className="card bg-base-100 shadow-lg border border-gray-200">
                    <div className="card-header bg-blue-600 text-white p-4 rounded-t-xl">
                        <h2 className="text-lg md:text-xl font-bold">
                            ক্যাটাগরি অনুযায়ী উপকারভোগীর পরিসংখ্যান
                        </h2>
                        <p className="text-sm text-blue-100 mt-1">
                            মোট উপকারভোগী: {toBN(totalBeneficiaries)}
                            &nbsp; | &nbsp;
                            ইউনিক: {toBN(uniqueBeneficiaries)}
                        </p>
                    </div>
                    <div className="card-body p-2 md:p-4">
                        {renderPieChart(
                            beneficiaryCategories,
                            "totalBeneficiaries",
                            "benefitsName",
                            "জন"
                        )}
                    </div>
                </div>


                {/* PROJECT PIE CHART */}
                <div className="card bg-base-100 shadow-lg border border-gray-200">
                    <div className="card-header bg-green-600 text-white p-4 rounded-t-xl">
                        <h2 className="text-lg md:text-xl font-bold">
                            তহবিলের উৎস অনুযায়ী প্রকল্পের পরিসংখ্যান
                        </h2>

                        <p className="text-sm text-green-100 mt-1">
                            মোট প্রকল্প: {toBN(totalProjects)}
                        </p>
                    </div>

                    <div className="card-body p-2 md:p-4">
                        {renderPieChart(
                            projectCategories,
                            "totalProjects",
                            "projectTypes",
                            "টি"
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

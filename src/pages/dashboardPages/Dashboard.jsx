import React, { useEffect, useState } from "react";
import axios from "axios";
import { toBN } from "react-en-bn";
import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const API_URL = import.meta.env.VITE_API_URL;

const Dashboard = () => {

    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState([]);
    const [total, setTotal] = useState(0);
    const [uniqueTotal, setUniqueTotal] = useState(0);

    useEffect(() => {

            const fetchDashboard = async () => {
                try {

                    const res = await axios.get(
                    `${API_URL}/api/beneficiaries/dashboard`
                    );

                    // Category-wise counts
                    setCategories(res.data.categories);

                    // Total MongoDB records
                    setTotal(res.data.totalBeneficiaries);

                    // Total unique beneficiaries
                    setUniqueTotal(res.data.uniqueBeneficiaries);

                } catch (error) {

                    console.error("Dashboard Error:", error);

                }finally {

                    setLoading(false);

                }
            };

        // IMPORTANT: Call the function
        fetchDashboard();
            
    }, []);

//   console.log("TOTAL RECORDS:", total);
//   console.log("UNIQUE BENEFICIARIES:", uniqueTotal);
//   console.log("CATEGORY DATA:", categories);

  if (loading) return <h3>Loading...</h3>;

  return (

    <>

        {/* Category Wise Beneficiary Pie Chart */}

        <div className="col-md-8 mb-4">

        <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
            <h5 className="m-3 text-xl font-bold">
               <span className="text-2xl">ক্যাটাগরি অনুযায়ী উপকারভোগীর পরিসংখ্যান</span> 
               &nbsp;&nbsp;&nbsp; 
               <span className="text-cyan-200">মোট উপকারভোগী: &nbsp; {toBN(total)}</span> 
               &nbsp;&nbsp;&nbsp; 
               <span className="text-cyan-200"> ইউনিক উপকারভোগী: &nbsp;{toBN(uniqueTotal)}</span>
            </h5>
            </div>

            <div className="card-body">

            <ResponsiveContainer width="100%" height={350}>

               <PieChart width={500} height={400}>

                <Pie
                    data={categories}
                    dataKey="totalBeneficiaries"
                    nameKey="benefitsName"
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    innerRadius={55}
                    paddingAngle={3}
                    
                    
                    label={({ name, percent }) =>
                    `${name} (${(percent * 100).toFixed(1)}%)`
                    }
                    fill="#0088FE"
                />

                <Tooltip
                    formatter={(value, name) => [
                    `${value} জন`,
                    name
                    ]}
                />

                <Legend
                    verticalAlign="bottom"
                    height={40}
                />

            </PieChart>

            </ResponsiveContainer>

            </div>

        </div>

        </div>
        {/* <div className="container mt-4">
            <h3 className="mb-4 text-3xl font-bold">
                ড্যাশবোর্ড
            </h3>
            <div className="row"> */}

                {/* Total Beneficiaries */}

                {/* <div className="col-md-4 mb-3">
                <div className="card shadow border-0 bg-primary text-white">
                    <div className="card-body">
                    <h5 className="text-2xl font-bold">মোট উপকারভোগী</h5>
                    <h2 className="text-2xl font-bold">{toBN(total)}</h2>
                    </div>
                </div>
                </div> */}

                {/* Unique Beneficiaries */}

                {/* <div className="col-md-4 mb-3">
                <div className="card shadow border-0 bg-success text-white">
                    <div className="card-body">
                    <h5 className="text-2xl font-bold">ইউনিক উপকারভোগী</h5>
                    <h2 className="text-2xl font-bold">{toBN(uniqueTotal)}</h2>
                    </div>
                </div>
                </div> */}

                {/* Category Wise Count */}

                {/* {categories.map((item, index) => {

                const colors = [
                    "bg-info",
                    "bg-warning",
                    "bg-danger",
                    "bg-secondary",
                    "bg-dark",
                    "bg-primary",
                    "bg-success"
                ];

                const color = colors[index % colors.length];

                return (

                    <div
                    className="col-md-4 mb-3"
                    key={item.benefitsId || item.benefitsName || index}
                    >

                    <div className={`card shadow border-0 ${color} text-white`}>

                        <div className="card-body">

                        <h5 className="text-3xl font-bold text-black">{item.benefitsName}</h5>
                          <h2 className="text-xl font-bold text-blue-600"> উপকারভোগী: {item.totalBeneficiaries}</h2>
                        </div>

                    </div>

                    </div>

                );

                })}


            </div>
        </div> */}
    </>
  );
};

export default Dashboard;
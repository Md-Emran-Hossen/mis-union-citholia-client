import React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { Link, useLoaderData } from 'react-router';
import { MdDelete } from 'react-icons/md';
import {HiPencilAlt} from 'react-icons/hi';
import {toBN} from 'react-en-bn';
import { useRevalidator } from "react-router";

const API_URL = import.meta.env.VITE_API_URL;

const AddProjectTypes = () => {
   const revalidator = useRevalidator();
   const loadedProjectTypes = useLoaderData();
   const [projectTypes, setProjectTypes] = useState(loadedProjectTypes || []);

   const [formData, setFormData] = useState({
        projectTypes: '',
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

     // IMPORTANT: Update local state whenever loader data changes
    useEffect(() => {
        setProjectTypes(loadedProjectTypes || []);
    }, [loadedProjectTypes]);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.projectTypes) {
            newErrors.projectTypes = "প্রকল্পের ধরন অবশ্যই বাছাই করতে হবে।";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }

        const projecttype = {
            projectTypes: formData.projectTypes,
        };

        // Save Services information to the database
        const result = await fetch(`${API_URL}/projectTypes`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(projecttype)
        })

        const data = await result.json();
       
        if (data.insertedId) {
           
            toast.success(`${formData.projectTypes} সফলভাবে ডেটাবেজে যুক্ত হয়েছে`);
            setFormData({ projectTypes: "" });
            setErrors({});
            
            revalidator.revalidate();
        } else {
            toast.error('প্রকল্পের ধরন যুক্ত করতে ব্যর্থ হয়েছে');
        }
};


 // DELETE PROJECT
  const handleDelete = async (_id) => {

    // Confirmation message
    const confirmDelete = window.confirm(
         "আপনি কি নিশ্চিত যে এই তথ্য টি মুছে ফেলতে চান?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
      const result = await fetch(
        `${API_URL}/projectType/${_id}`,
        {
          method: "DELETE",
        }
      );

      if (!result.ok) {
        throw new Error("ডিলিট ফেইলড");
      }

      const data = await result.json();

      if (data.deletedCount > 0) {
        toast.success("প্রজেক্টের ধরন সফলভাবে মুছে ফেলা হয়েছে");

        // Reload loader data
        revalidator.revalidate();
      } else {
        toast.error("প্রকল্পের ধরন খুঁজে পাওয়া যায়নি");
      }
    } catch (error) {
      console.error(error);
      toast.error("প্রকল্পের ধরন মুছে ফেলা সম্ভব নয়");
    }
  };

return (
    <>
    <div className="p-4">
        <h2 className="text-xl md:text-center font-bold mt-5 p-2 underline">প্রকল্পের নাম যুক্ত করুন</h2>
        <div className="mx-auto mt-5 p-2">
            <form onSubmit={handleSubmit} className="w-full">
                <div className="md:flex md:items-center mb-6">
                    <div className="md:w-1/3">
                        <label className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4">
                            প্রকল্পের ধরনের নাম:
                        </label>
                    </div>
                    <div className="md:w-1/3">
                        <input
                            type="text"
                            name="projectTypes"
                            value={formData.projectTypes}
                            onChange={handleInputChange}
                            className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
          leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                        />
                    </div>
                    {errors.projectTypes && <p className='text-red-500 text-xs'>{errors.projectTypes}</p>}
                </div>

                <div className="md:flex md:items-center">
                    <div className="md:w-1/3"></div>
                    <div className="md:w-2/3">

                        <input
                            className="shadow bg-purple-500 hover:bg-purple-400 focus:shadow-outline focus:outline-none text-white 
                       font-bold py-2 px-4 mb-10 rounded"
                            value="সংরক্ষণ করুন"
                            type="submit"
                        />
                    </div>
                </div>
            </form>
        </div>
    </div>

    <div>
            <div className="mt-14 mx-2 my-5">
                <div className="flex justify-center justify-items-center">
                    <h1 className="text-2xl font-bold text-center mb-10">
                        মোট প্রকল্পের ধরন: {toBN(projectTypes.length)}
                    </h1>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    <Link to="/dashboard">
                        <button
                            className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white 
py-2 px-4 border border-blue-500 hover:border-transparent rounded-tl-md rounded-br-md"
                        >
                            ড্যাশবোর্ড
                        </button>
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="table table-xs">
                        <thead>
                            <tr className="bg-green-50 font-bold text-xl">
                                <th>ক্রম</th>
                                <th>প্রকল্পের নাম</th>
                                <th>কার্যক্রম</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projectTypes.map((projectType, index) => (
                                <tr key={projectType._id}
                                    className="hover:bg-gray-100 text-xl"
                                >   
                                    <td>{toBN(index + 1)}</td>       
                                    <td>{projectType.projectTypes}</td>
                                    <td>
                                        <Link to={`/dashboard/projecttype/${projectType._id}`}>
                                            <button className="btn btn-outline btn-accent m-1">
                                                <HiPencilAlt /> সংশোধন
                                            </button>
                                        </Link>
                                        <button onClick={() => handleDelete(projectType._id)}
                                            className="btn btn-outline btn-error m-1">
                                                   {/* className="btn btn-outline btn-error m-1" disabled={true}> */}
                                            <MdDelete />বাতিল
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </ >
);
};

export default AddProjectTypes;
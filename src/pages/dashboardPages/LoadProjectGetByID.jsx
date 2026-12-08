import { useLoaderData, useNavigate, Link } from 'react-router';
import toast from 'react-hot-toast';

// const API_URL = import.meta.env.VITE_API_URL;

const LoadProjectGetByID = () => {
    const loadedData = useLoaderData();
       const navigate = useNavigate();
       const handleEdit = (event) => {
           event.preventDefault();

           const form = new FormData(event.currentTarget);
           const projectsName = form.get("projectsName");
           const projectsDetails = form.get("projectsDetails");
           const projectBudget = form.get("projectBudget");
           const projectImplementingPerson = form.get("projectImplementingPerson");
           const numberOfBeneficiaries = form.get("numberOfBeneficiaries");
           const projectLocation = form.get("projectLocation");
           const ward = form.get("ward");
           const village = form.get("village");
           const locationInMap = form.get("locationInMap");
           const fiscalYear = form.get("fiscalYear");
           const projectTypes = form.get("projectTypes");
       };
   
       return (
           <div>
               <div className="my-5 mx-2 mt-20">
                   <div className="flex justify-center justify-items-center">
                       <h1 className="text-3xl font-bold text-center mb-10">
                           প্রকল্পের তথ্য বিস্তারিত :
                       </h1>
                       &nbsp;&nbsp;&nbsp;
                       <Link to="/dashboard">
                           <button
                               className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white 
     py-2 px-4 border border-blue-500 hover:border-transparent rounded-tl-md rounded-br-md"
                           >
                               ড্যাশবোর্ড
                           </button>
                       </Link>
                   </div>
                   <form className="w-full ">
                        <div className="md:flex md:items-center mb-6">
                           <div className="md:w-1/3">
                               <label
                                   className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                   htmlFor="projectsName"
                               >
                                    প্রকল্পের নাম:
                               </label>
                           </div>
                           <div className="md:w-1/3">
                               <input
                                   className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
         leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                   id="projectsName"
                                   type="text"
                                   name="projectsName"
                                   readOnly={true}
                                   defaultValue={loadedData.projectsName}
                               />
                           </div>
                       </div>
                       
                       <div className="md:flex md:items-center mb-6">
                           <div className="md:w-1/3">
                               <label
                                   className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                   htmlFor="projectsDetails"
                               >
                                   প্রকল্পের বিস্তারিত:
                               </label>
                           </div>
                           <div className="md:w-1/3">
                               <input
                                   className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
         leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                   id="projectsDetails"
                                   type="text"
                                   name="projectsDetails"
                                   readOnly={true}
                                   defaultValue={loadedData.projectsDetails}
                               />
                           </div>
                       </div>
   
                       <div className="md:flex md:items-center mb-6">
                           <div className="md:w-1/3">
                               <label
                                   className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                   htmlFor="projectBudget"
                               >
                                    প্রকল্পের বরাদ্দ:
                               </label>
                           </div>
                           <div className="md:w-1/3">
                               <input
                                   className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
         leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                   id="projectBudget"
                                   type="text"
                                   name="projectBudget"
                                   readOnly={true}
                                   defaultValue={loadedData.projectBudget}
                               />
                       </div>
                       </div>
   
                       <div className="md:flex md:items-center mb-6">
                           <div className="md:w-1/3">
                               <label
                                   className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                   htmlFor="projectImplementingPerson"
                               >
                                  প্রকল্প বাস্তবায়নের মাধ্যম/ ঠিকাদার/সভাপতি:
                               </label>
                           </div>
                           <div className="md:w-1/3">
                               <input
                                   className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
         leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                   id="projectImplementingPerson"
                                   type="text"
                                   name="projectImplementingPerson"
                                   readOnly={true}
                                   defaultValue={loadedData.projectImplementingPerson}
                               />
                           </div>
                       </div>
                       
                       <div className="md:flex md:items-center mb-6">
                           <div className="md:w-1/3">
                               <label
                                   className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                   htmlFor="numberOfBeneficiaries"
                               >
                                   উপকারভোগীর সংখ্যা:
                               </label>
                           </div>
                           <div className="md:w-1/3">
                               <input
                                   className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
                                 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                   id="numberOfBeneficiaries"
                                   type="text"
                                   name="numberOfBeneficiaries"
                                   readOnly={true}
                                   defaultValue={loadedData.numberOfBeneficiaries}
                               />
                           </div>
                       </div>
   
                       <div className="md:flex md:items-center mb-6">
                           <div className="md:w-1/3">
                               <label
                                   className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                   htmlFor="projectLocation"
                               >
                                    প্রকল্পের অবস্থান:
                               </label>
                           </div>
                           <div className="md:w-1/3">
                               <textarea
                                   className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
         leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                   id="projectLocation"
                                   type="text"
                                   name="projectLocation"
                                   rows={4}
                                   readOnly={true}
                                   defaultValue={loadedData.projectLocation}
                               />
                           </div>
                       </div>
   
                       <div className="md:flex md:items-center mb-6">
                           <div className="md:w-1/3">
                               <label
                                   className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                   htmlFor="ward"
                               >
                                   ওয়ার্ড নম্বর:
                               </label>
                           </div>
                           <div className="md:w-1/3">
                               <input
                                   className="bg-gray-200 appearance-none border-2
                                     border-gray-200 rounded-none w-full py-2 px-4
                                     text-gray-700 leading-tight focus:outline-none
                                     focus:bg-white focus:border-purple-500"
                                   id="ward"
                                   type="text"
                                   name="ward"
                                   readOnly={true}
                                   defaultValue={loadedData.ward}
                               />
                           </div>
                       </div>
   
                       <div className="md:flex md:items-center mb-6">
                           <div className="md:w-1/3">
                               <label
                                   className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                   htmlFor="village"
                               >
                                   গ্রামের নাম:
                               </label>
                           </div>
                           <div className="md:w-1/3">
                               <textarea
                                   className="bg-gray-200 appearance-none border-2 border-gray-200 rounded-none w-full py-2 px-4 text-gray-700 
         leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                                   id="village"
                                   type="text"
                                   name="village"
                                   rows={5}
                                   readOnly={true}
                                   defaultValue={loadedData.village}
                               />
                           </div>
                       </div>
   
                       <div className="md:flex md:items-center mb-6">
                           <div className="md:w-1/3">
                               <label
                                   className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                   htmlFor="locationInMap"
                               >
                                   ম্যাপে প্রকল্পের অবস্থান:
                               </label>
                           </div>
                           <div className="md:w-1/3">
                               <input
                                   className="bg-gray-200 appearance-none border-2
                                     border-gray-200 rounded-none w-full py-2 px-4
                                     text-gray-700 leading-tight focus:outline-none
                                     focus:bg-white focus:border-purple-500"
                                   id="locationInMap"
                                   type="text"
                                   name="locationInMap"
                                   readOnly={true}
                                   defaultValue={loadedData.locationInMap}
                               />
                           </div>
                       </div>
   
                       <div className="md:flex md:items-center mb-6">
                           <div className="md:w-1/3">
                               <label
                                   className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                   htmlFor="fiscalYear"
                               >
                                  অর্থবছর:
                               </label>
                           </div>
                           <div className="md:w-1/3">
                               <input
                                   className="bg-gray-200 appearance-none border-2
                                     border-gray-200 rounded-none w-full py-2 px-4
                                     text-gray-700 leading-tight focus:outline-none
                                     focus:bg-white focus:border-purple-500"
                                   id="fiscalYear"
                                   type="text"
                                   name="fiscalYear"
                                   readOnly={true}
                                   defaultValue={loadedData.fiscalYear}
                               />
                           </div>
                       </div>
   
                       <div className="md:flex md:items-center mb-6">
                           <div className="md:w-1/3">
                               <label
                                   className="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                                   htmlFor="projectTypes"
                               >
                                   তহবিলের উৎস:
                               </label>
                           </div>
                           <div className="md:w-1/3">
                               <input
                                   className="bg-gray-200 appearance-none border-2
                                     border-gray-200 rounded-none w-full py-2 px-4
                                     text-gray-700 leading-tight focus:outline-none
                                     focus:bg-white focus:border-purple-500"
                                   id="projectTypes"
                                   type="text"
                                   name="projectTypes"
                                   readOnly={true}
                                   defaultValue={loadedData.projectTypes}
                               />
                           </div>
                       </div>
   
                       <div className="md:flex md:items-center">
                           <div className="md:w-1/3"></div>
                            <div className="md:w-2/3">
                               <Link to="/dashboard/loadProjects">
                                   <button
                                       className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white 
                                       py-2 px-4 border border-blue-500 hover:border-transparent rounded-tl-md rounded-br-md"
                                   >
                                       তালিকায় ফেরত যান
                                   </button>
                               </Link>
                            </div>
                          
                       </div>
                   </form>
               </div>
           </div>
       );
   };

export default LoadProjectGetByID;
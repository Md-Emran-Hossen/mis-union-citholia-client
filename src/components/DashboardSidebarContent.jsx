import { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import {
  FaUser,
  FaUsers,
  FaEnvelope,
  FaSignOutAlt,
  FaPenAlt,
} from "react-icons/fa";

const DashboardSidebarContent = () => {
  const { user, logOutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  // console.log("USER Object data:=", user);
  const handleLogout = () => {
    logOutUser();
    navigate("/login");
  };

  return (
    <div className="p-4">
      {/* User Profile Info */}
      <div className="flex flex-row lg:flex-col items-start gap-2">
        <img
          src={user?.photoUrl}
          alt="User Profile"
          className="w-16 rounded-full"
        />
        <span>{user?.displayName}</span>
        <span className="text-xs">{user?.email}</span>
      </div>
      <hr className="my-4" />


      {/* Sidebar Links */}
      <nav className="flex flex-col gap-4">
        {/* Profile Link */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "text-blue-600" : "text-gray-600 hover:text-blue-500"
          }
        >
          <FaUser className="inline mr-2" />
          ড্যাশবোর্ড
        </NavLink>

        {/* Profile Link */}
        <NavLink
          to="/dashboard/profile"
          className={({ isActive }) =>
            isActive ? "text-blue-600" : "text-gray-600 hover:text-blue-500"
          }
        >
          <FaUser className="inline mr-2" />
          পরিচিতি
        </NavLink>

        {!user?.isBlocked && (
          <>
            {" "}
            {/* Admin Links */}
            {user?.isAdmin && (
              <>
                <NavLink
                  to="/dashboard/allUsers"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaUsers className="inline mr-2" />
                  ব্যবহারকারী তালিকা
                </NavLink>

                <NavLink
                  to="/dashboard/addYear"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  বছর যুক্ত করুন
                </NavLink>

                <NavLink
                  to="/dashboard/addMonth"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  মাস যুক্ত করুন
                </NavLink>


                <NavLink
                  to="/dashboard/addFiscalYear"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  অর্থবছর যুক্ত করুন
                </NavLink>

                <NavLink
                  to="/dashboard/addBenefits"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  সরকারি সহায়তার নাম যুক্ত করুন
                </NavLink>

                <NavLink
                  to="/dashboard/addProjectTypes"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  প্রকল্পের ধরন যুক্ত করুন
                </NavLink>

                <NavLink
                  to="/dashboard/addSingleProjects"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  একক প্রকল্প যুক্ত করুন
                </NavLink>

                <NavLink
                  to="/dashboard/addProjects"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  প্রকল্প যুক্ত করুন
                </NavLink>

                <NavLink
                  to="/dashboard/loadProjects"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  প্রকল্প তালিকা
                </NavLink>

                <NavLink
                  to="/dashboard/addSingleBeneficiaries"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  একক উপকারভোগী যুক্ত করুন
                </NavLink>

                <NavLink
                  to="/dashboard/addBeneficiaries"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  উপকারভোগী যুক্ত করুন
                </NavLink>

                <NavLink
                  to="/dashboard/loadBeneficiaries"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  উপকারভোগী তালিকা
                </NavLink>

                {/* <NavLink
                  to="/dashboard/addMonthlyIncome"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  মাসিক আয় যুক্ত করুন
                </NavLink> */}

                {/* <NavLink
                  to="/dashboard/loadMonthlyIncome"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  আয়ের তালিকা
                </NavLink> */}

                {/* <NavLink
                  to="/dashboard/addMonthlyExpense"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  মাসিক ব্যয় যুক্ত করুন
                </NavLink> */}
                {/* <NavLink
                  to="/dashboard/loadMonthlyExpense"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  মাসিক ব্যয়ের তথ্য যুক্তকরুন
                </NavLink> */}
                <NavLink
                  to="/dashboard/addCashBookData"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  আয়-ব্যয়ের তথ্য যুক্তকরুন
                </NavLink>
                <NavLink
                  to="/dashboard/loadCashBook"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                 আয়-ব্যয়ের তালিকা
                </NavLink>
                <NavLink
                  to="/dashboard/loadCashBookStatement"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  ক্যাশবুক স্টেটমেন্ট
                </NavLink>
              </>
            )}
            {/* User Links */}
            {!user?.isAdmin && (
              <>
                <NavLink
                  to="/dashboard/loadBeneficiaries"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  উপকারভোগী তালিকা
                </NavLink>

                <NavLink
                  to="/dashboard/loadProjects"
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }
                >
                  <FaPenAlt className="inline mr-2" />
                  প্রকল্প তালিকা
                </NavLink>
              </>
            )}
          </>
        )}
        {/* Logout */}
        <button
          onClick={handleLogout}
          className="text-red-600 text-sm hover:underline flex items-center"
        >
          <FaSignOutAlt className="inline mr-2" />
          লগআউট
        </button>
      </nav>
    </div>
  );
};

export default DashboardSidebarContent;

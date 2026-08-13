import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Account = () => {
  const navigate = useNavigate();

  const {
    user,
    loading,
    logout,
  } = useAuth();

  // ======================================
  // LOADING
  // ======================================

  if (loading) {
    return (
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center py-20">
            <p className="text-lg font-semibold">
              Loading account...
            </p>
          </div>
        </div>
      </section>
    );
  }

  // ======================================
  // LOGOUT
  // ======================================

  const handleLogout = async () => {
    try {
      await logout();

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      console.error(
        "Logout failed:",
        error
      );
    }
  };

  // ======================================
  // ACCOUNT PAGE
  // ======================================

  return (
    <section className="bg-gray-50 py-12 min-h-screen">
      <div className="container mx-auto px-4">

        {/* ==================================
            PAGE HEADER
        ================================== */}

        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold">
            My Account
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your account information
          </p>
        </div>


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ==================================
              LEFT SIDEBAR
          ================================== */}

          <div className="bg-white rounded-lg shadow-md p-6">

            {/* PROFILE IMAGE */}

            <div className="flex flex-col items-center text-center">

              <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center text-3xl font-bold mb-4">
                {user?.firstName
                  ?.charAt(0)
                  .toUpperCase()}
              </div>

              <h2 className="text-xl font-semibold">
                {user?.firstName}{" "}
                {user?.lastName}
              </h2>

              <p className="text-gray-500 mt-1">
                {user?.email}
              </p>

            </div>


            {/* MENU */}

            <div className="mt-8 space-y-2">

              <button
                type="button"
                className="w-full text-left px-4 py-3 rounded-lg bg-primary text-white font-medium"
              >
                Account Details
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate("/Shop")
                }
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100"
              >
                Continue Shopping
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 rounded-lg text-red-500 hover:bg-red-50"
              >
                Logout
              </button>

            </div>

          </div>


          {/* ==================================
              ACCOUNT DETAILS
          ================================== */}

          <div className="lg:col-span-2">

            <div className="bg-white rounded-lg shadow-md p-6 md:p-8">

              <div className="flex justify-between items-center mb-8">

                <div>
                  <h2 className="text-2xl font-semibold">
                    Account Details
                  </h2>

                  <p className="text-gray-500 mt-1">
                    Your personal information
                  </p>
                </div>

              </div>


              {/* ==================================
                  USER INFORMATION
              ================================== */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* FIRST NAME */}

                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">
                    First Name
                  </label>

                  <div className="border rounded-lg px-4 py-3">
                    {user?.firstName || "-"}
                  </div>
                </div>


                {/* LAST NAME */}

                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">
                    Last Name
                  </label>

                  <div className="border rounded-lg px-4 py-3">
                    {user?.lastName || "-"}
                  </div>
                </div>


                {/* EMAIL */}

                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">
                    Email
                  </label>

                  <div className="border rounded-lg px-4 py-3">
                    {user?.email || "-"}
                  </div>
                </div>


                {/* PHONE */}

                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">
                    Phone Number
                  </label>

                  <div className="border rounded-lg px-4 py-3">
                    {user?.phone || "-"}
                  </div>
                </div>

              </div>


              {/* ==================================
                  ACCOUNT STATUS
              ================================== */}

              <div className="mt-8 border-t pt-6">

                <h3 className="text-lg font-semibold mb-4">
                  Account Status
                </h3>

                <div className="flex items-center gap-3">

                  <span className="w-3 h-3 rounded-full bg-green-500"></span>

                  <span className="text-green-600 font-medium">
                    Active
                  </span>

                </div>

              </div>


              {/* ==================================
                  ACTIONS
              ================================== */}

              <div className="mt-8 flex flex-col sm:flex-row gap-3">

                <button
                  type="button"
                  onClick={() =>
                    navigate("/Product")
                  }
                  className="bg-primary text-white border border-primary hover:bg-transparent hover:text-primary px-6 py-3 rounded-full font-semibold"
                >
                  Continue Shopping
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-6 py-3 rounded-full font-semibold"
                >
                  Logout
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Account;
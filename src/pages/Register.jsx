
import { useState } from "react";
import useAuth from "../hooks/useAuth";
const Register = () => {
  const { register } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const registerHandle = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget);
    const details = {
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    };
    // Password validation
    if (details.password !== details.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await register({
        email: details.email,
        password: details.password,
      });

      console.log("Registration successful");

    } catch (err) {
      setError(
        err.message || "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="latest-products" className="py-10">
        <div className="container mx-auto px-4">
          <p>Loading latest products...</p>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Register and login */}
      <section id="register-login-page" className="bg-white py-16">
        <div className="container mx-auto justify-center  px-4">
          <div className="flex flex-col md:flex-row gap-4">

            <div className="md:w-1/2 bg-white rounded-lg shadow-md p-4 md:p-10 md:m-10">
              <h2 className="text-2xl font-semibold mb-4">Register</h2>
              <form onSubmit={(e) => registerHandle(e)}>
                <div className="mb-3">
                  <label htmlFor="register-email" className="block ">
                    Email
                  </label>
                  <input
                    type="email" name="email"
                    id="register-email"
                    className="w-full px-3 py-1 border focus:border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                    required=""
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="register-password" className="block ">
                    Password
                  </label>
                  <input
                    type="password" name="password"
                    id="register-password"
                    className="w-full px-3 py-1 border focus:border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                    required=""
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="register-confirm-password" className="block ">
                    Confirm Password
                  </label>
                  <input name="confirmPassword"
                    type="password"
                    id="register-confirm-password"
                    className="w-full px-3 py-1 border focus:border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                    required=""
                  />
                </div>

                {/* ERROR */}

                {error && (
                  <p className="text-red-500 mb-3">
                    {error}
                  </p>
                )}


                {/* SUBMIT */}

                <button
                  type="submit"
                  className="bg-primary text-white border border-primary hover:bg-transparent hover:text-primary py-2 px-3 rounded-full w-full"
                >
                  Register
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Register

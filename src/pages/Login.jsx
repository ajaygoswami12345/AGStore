import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ======================================
  // LOGIN SUBMIT
  // ======================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(username, password);

      navigate("/account");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6 md:p-10">

          <h2 className="text-2xl font-semibold mb-6">
            Login
          </h2>

          {/* ERROR */}

          {error && (
            <div className="mb-5 p-3 bg-red-100 text-red-600 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* USERNAME */}

            <div className="mb-4">
              <label
                htmlFor="login-username"
                className="block mb-2"
              >
                Username
              </label>

              <input
                type="text"
                id="login-username"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
                className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter your username"
                required
              />
            </div>

            {/* PASSWORD */}

            <div className="mb-4">
              <label
                htmlFor="login-password"
                className="block mb-2"
              >
                Password
              </label>

              <input
                type="password"
                id="login-password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter your password"
                required
              />
            </div>

            {/* REMEMBER */}

            <div className="flex items-center mb-5">
              <input
                type="checkbox"
                id="remember-me"
                className="mr-2"
              />

              <label htmlFor="remember-me">
                Remember Me
              </label>
            </div>

            {/* FORGOT PASSWORD */}

            <div className="mb-5">
              <button
                type="button"
                className="text-primary hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {/* LOGIN */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white border border-primary hover:bg-transparent hover:text-primary py-2 px-4 rounded-full disabled:opacity-50"
            >
              {loading
                ? "Logging in..."
                : "Login"}
            </button>

          </form>

          {/* REGISTER */}

          <div className="mt-6 text-center">
            <p className="mb-2">
              Don't have an account?
            </p>

            <Link
              to="/register"
              className="text-primary hover:underline"
            >
              Create Account
            </Link>
          </div>

          {/* DEMO */}

          <div className="mt-6 p-4 bg-gray-100 rounded-lg">
            <p className="font-semibold mb-1">
              Demo Account
            </p>

            <p>
              Username: emilys
            </p>

            <p>
              Password: emilyspass
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Login;
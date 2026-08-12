import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    setError("");

    if (
      !username.trim() ||
      !password.trim()
    ) {

      setError(
        "Please enter Username and Password."
      );

      return;
    }

    try {

      setLoading(true);

      const data = await loginUser(
        username.trim(),
        password
      );

      // -----------------------------------------
      // STORE USER INFORMATION
      // -----------------------------------------

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      localStorage.setItem(
        "username",
        data.user.username
      );

      // -----------------------------------------
      // REDIRECT
      // -----------------------------------------

      navigate(
        "/dashboard",
        { replace: true }
      );

    } catch (err: any) {

      console.error(
        "Login error:",
        err
      );

      setError(
        err.message ||
        "Invalid username or password."
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 flex items-center justify-center p-6">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">

        {/* Header */}

        <div className="bg-blue-600 text-white rounded-t-2xl px-8 py-6 text-center">

          <h1 className="text-3xl font-bold">
            Recruitment Management System
          </h1>

          <p className="text-blue-100 mt-2">
            Secure Login
          </p>

        </div>

        {/* Login Form */}

        <form
          onSubmit={handleLogin}
          className="p-8"
        >

          {/* Username */}

          <div className="mb-5">

            <label className="block font-medium mb-2">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              disabled={loading}
              autoComplete="username"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none disabled:bg-gray-100"
            />

          </div>

          {/* Password */}

          <div className="mb-4">

            <label className="block font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              disabled={loading}
              autoComplete="current-password"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none disabled:bg-gray-100"
            />

          </div>

          {/* Error */}

          {error && (

            <div className="mb-5 bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm">

              {error}

            </div>

          )}

          {/* Login Button */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-lg transition"
          >

            {loading
              ? "Logging in..."
              : "Login"}

          </button>

          {/* Footer */}

          <div className="mt-8 border-t pt-4 text-center">

            <p className="text-sm text-gray-600">
              Designed & Developed by
            </p>

            <p className="text-sm font-semibold text-blue-600">
              Saqlain Wani
            </p>

            <p className="text-xs text-gray-400">
              Version 1.0
            </p>

          </div>

        </form>

      </div>

    </div>

  );
}

export default Login;
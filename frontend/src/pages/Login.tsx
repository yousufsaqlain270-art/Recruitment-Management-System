import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {

    e.preventDefault();

    if (username.trim() && password.trim()) {

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);

      navigate("/dashboard");

    } else {

      alert("Please enter Username and Password.");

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

          <div className="mb-5">

            <label className="block font-medium mb-2">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

          </div>

          <div className="mb-6">

            <label className="block font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Login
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
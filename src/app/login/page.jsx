
import React from "react";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-blue-500 to-purple-600">
      
      {/* Login Card */}
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md z-10 relative">
        <h2 className="text-3xl font-bold text-gray-800 text-center">Login</h2>
        <p className="text-gray-500 text-center mt-2">Access your Mobile Market account</p>

        {/* Form */}
        <form className="mt-6">
          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="********"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right mb-4">
            <a href="#" className="text-blue-500 hover:underline text-sm">
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-300"
          >
            Login
          </button>
        </form>

       
      </div>
    </div>
  );
};

export default Login;

"use client"
import { auth } from "@/Firebase/Firebase.config";
import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";

const Login = () => {
   const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful!");
    } catch (error) {
      alert(error.message);
    }
  };
  return (
        <div>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="email" 
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input 
          type="password" 
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button type="submit">Login</button>
      </form>
    </div>
    // <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      
    //   {/* Login Card */}
    //   <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md z-10 relative">
    //     <h2 className="text-3xl font-bold text-gray-800 text-center">Login</h2>
    //     <p className="text-gray-500 text-center mt-2">Access your Mobile Market account</p>

    //     {/* Form */}
    //     <form className="mt-6">
    //       {/* Email */}
    //       <div className="mb-4">
    //         <label htmlFor="email" className="block text-gray-700 font-medium mb-1">
    //           Email
    //         </label>
    //         <input
    //           type="email"
    //           id="email"
    //           placeholder="you@example.com"
    //           className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
    //         />
    //       </div>

    //       {/* Password */}
    //       <div className="mb-4">
    //         <label htmlFor="password" className="block text-gray-700 font-medium mb-1">
    //           Password
    //         </label>
    //         <input
    //           type="password"
    //           id="password"
    //           placeholder="********"
    //           className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
    //         />
    //       </div>

    //       {/* Forgot Password */}
    //       <div className="text-right mb-4">
    //         <a href="#" className="text-blue-500 hover:underline text-sm">
    //           Forgot Password?
    //         </a>
    //       </div>

    //       {/* Login Button */}
    //       <button
    //         type="submit"
    //         className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-300"
    //       >
    //         Login
    //       </button>
    //     </form>

    //     {/* Divider */}
    //     <div className="flex items-center my-6">
    //       <hr className="flex-grow border-gray-300" />
    //       <span className="mx-3 text-gray-400">OR</span>
    //       <hr className="flex-grow border-gray-300" />
    //     </div>

    //     {/* Social Login */}
    //     <div className="flex justify-center gap-4">
    //       <button className="flex items-center justify-center border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-100">
    //         <img src="/google.svg" alt="Google" className="w-5 h-5 mr-2" />
    //         Google
    //       </button>
    //       <button className="flex items-center justify-center border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-100">
    //         <img src="/facebook.svg" alt="Facebook" className="w-5 h-5 mr-2" />
    //         Facebook
    //       </button>
    //     </div>

    //     {/* Register Link */}
    //     <p className="mt-6 text-center text-gray-500">
    //       Don’t have an account?{" "}
    //       <a href="/register" className="text-blue-500 hover:underline">
    //         Register
    //       </a>
    //     </p>
    //   </div>
    // </div>
  );
};

export default Login;

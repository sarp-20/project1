import React from 'react'
import { Link,useNavigate } from "react-router-dom";

const Signup = () => {

    const navigate = useNavigate();

    const handleSubmit = (e) => {
    e.preventDefault(); 
    console.log("Account created!");
    navigate("/email"); 
  };
  return (
    <>
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-600 to-cyan-400 px-4">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-md">
        
        
        <div className="flex flex-col items-center">
          
          <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
          <p className="text-gray-500 text-sm">
            Join Hire-a-Helper community
          </p>
        </div>

        
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              First name
            </label>
            <input
              type="text"
              
              placeholder="Enter your First name"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

           <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Last name
            </label>
            <input
              type="text"
              
              placeholder="Enter your Last name"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

                <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Email Address
            </label>
            <input
              type="email"
              
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

      <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Phone Number
            </label>
            <input
              type="text"
              maxLength="10"
              placeholder="Enter your Phone number"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>


          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Password
            </label>
            <input
              type="password"
              
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none" />
          </div>


         
          <button
            type="submit"
            className="w-full py-2 rounded-md text-white font-semibold bg-gradient-to-r from-indigo-500 to-cyan-400 hover:opacity-90 transition">
            Create Account
          </button>
        </form>

        
        <p className="mt-6 text-center text-sm text-gray-600">
  Already have an account?{" "}
  <Link to={"/"} className="text-blue-600 font-medium hover:underline">
    Sign in
  </Link>
</p>
      </div>
    </div>
    </>
  )
}

export default Signup
import React from 'react'
import { FaBell } from "react-icons/fa";      
import { FaCamera } from "react-icons/fa";    
import { FaTrash } from "react-icons/fa";     
import { FaKey } from "react-icons/fa";    
const Setting = () => {
  return (
   <>
   <div className="ml-64 flex flex-col w-[calc(100%-16rem)] bg-gray-900 text-white min-h-screen border-l border-gray-700">
     
      <div className="sticky top-0 z-20 flex justify-between items-center bg-gray-900 p-6 border-b border-gray-700">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-gray-400">Manage your profile and account preferences</p>
        </div>
        <div className="relative">
          <FaBell size={24} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 py-0.5 rounded-full">
            3
          </span>
        </div>
      </div>

      
      <div className="flex justify-center mt-10 px-6 pb-10">
        <form
         
          className="bg-white text-black rounded-xl shadow-lg p-8 w-full max-w-2xl"
        >
          
          <h2 className="text-2xl font-bold mb-6">Profile Picture</h2>
          <div className="flex items-center gap-6 mb-8">
            <img
              src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"
              alt="Profile"
              className="w-20 h-20 rounded-full border"
            />
            <div className="flex gap-3 flex-wrap">
              <button className="flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg">
                <FaCamera size={18} /> Change Photo
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-100">
                <FaTrash size={18} /> Remove
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-100">
                <FaKey size={18} /> Change Password
              </button>
            </div>
          </div>

        
          <h2 className="text-2xl font-bold mb-4">Personal Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block font-semibold">First name</label>
              <input
                type="text"
                name="firstName"
                
                className="w-full border rounded p-2"
              />
            </div>
            <div>
              <label className="block font-semibold">Last name</label>
              <input
                type="text"
                name="lastName"
                
                className="w-full border rounded p-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block font-semibold">Email Address</label>
              <input
                type="email"
                name="email"
              
                className="w-full border rounded p-2"
              />
            </div>
            <div>
              <label className="block font-semibold">Phone Number</label>
              <input
                type="text"
                name="phone"
                
                className="w-full border rounded p-2"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block font-semibold">
              Bio <span className="text-gray-400">(Optional)</span>
            </label>
            <textarea
              name="bio"
             
              rows="3"
              className="w-full border rounded p-2"
            />
          </div>

         
          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 rounded-lg"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
   </>
  )
}

export default Setting
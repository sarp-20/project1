import React from 'react'

import { FaBell } from "react-icons/fa";
const AddTasks = () => {

  return (
    <>
     <div className="ml-64 flex flex-col w-[calc(100%-16rem)] bg-gray-900 text-white min-h-screen border-l border-gray-700">
      {/* Header */}
      <div className="sticky top-0 z-20 flex justify-between items-center bg-gray-900 p-6 border-b border-gray-700">
        <div>
          <h1 className="text-3xl font-bold">Add Task</h1>
          <p className="text-gray-400">Create a task and find someone to help you</p>
        </div>
        <div className="relative">
          <FaBell size={24} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 py-0.5 rounded-full">
            3
          </span>
        </div>
      </div>

     
      <div className="flex justify-center mt-10 px-6 pb-10">
        <form className="bg-white text-black rounded-xl shadow-lg p-8 w-full max-w-2xl">
          <h2 className="text-2xl font-bold mb-1">Add New Task</h2>
          <p className="text-gray-600 mb-6">Create a task and find someone to help you</p>
          <label className="block font-semibold">Task Title</label>
          <input
            type="text"
            name="title"
            className="w-full border rounded p-2 mb-4"
            required/>

          
          <label className="block font-semibold">Description</label>
          <textarea
            name="description"
            
            className="w-full border rounded p-2 mb-4"
            rows="3"/>

          
          <label className="block font-semibold">Location</label>
          <input
            type="text"
            name="location"
            
            className="w-full border rounded p-2 mb-4"/>

          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold">Start Date</label>
              <input
                type="date"
                name="startDate"
                
                className="w-full border rounded p-2 mb-4"/>
            </div>
            <div>
              <label className="block font-semibold">Start Time</label>
              <input
                type="time"
                name="startTime"
               
                className="w-full border rounded p-2 mb-4"
              />
            </div>
            <div>
              <label className="block font-semibold">End Date (Optional)</label>
              <input
                type="date"
                name="endDate"
                
                className="w-full border rounded p-2 mb-4"
              />
            </div>
            <div>
              <label className="block font-semibold">End Time (Optional)</label>
              <input
                type="time"
                name="endTime"
                
                className="w-full border rounded p-2 mb-4"
              />
            </div>
          </div>

          
          <label className="block font-semibold">Category</label>
          <select
            name="category"
            
            className="w-full border rounded p-2 mb-4"
          >
            <option value="">Select category</option>
            <option value="moving">Moving</option>
            <option value="cleaning">Cleaning</option>
            <option value="it">IT Support</option>
            <option value="other">Other</option>
          </select>

          
          <label className="block font-semibold">Task Image (Optional)</label>
          <div className="border-2 border-dashed border-gray-400 rounded-lg p-6 text-center mb-6">
            <input
              type="file"
              name="image"
              accept="image/png, image/jpeg, image/gif"
              
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <div className="flex flex-col items-center">
                <span className="text-3xl">📤</span>
                <p>Upload a File or drag and drop</p>
                <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
              </div>
            </label>
          </div>

          
          <div className="flex justify-between items-center">
            <button
              type="submit"
              className="bg-blue-500 text-white font-semibold px-6 py-2 rounded hover:bg-blue-600"
            >
              Post Task
            </button>
            <button
              type="button"
              className="text-gray-600 font-semibold hover:underline"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
    </>
  )
}

export default AddTasks
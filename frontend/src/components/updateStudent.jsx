import axios from 'axios'
import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'

const UpdateStudent = () => {

    const {update, setUpdate} = useState()

    const handleChange = (e) => {
        setUpdate = ({
            ...update,
            [e.target.name] : e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        axios
        .post("localhost:3000/update/:id", update)
        .then((res) => {
            console.log("updated id:"+ res.data.id)
            setUpdate({ name: "", email: ""})
            Navigate("/")
        })
    }



  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 to-blue-100 flex justify-center items-center p-6">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6">
        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-700 mb-4 text-center">
          Add New Student
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-gray-600 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter student name"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter student email"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition"
          >
            update Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateStudent

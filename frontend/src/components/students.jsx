import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Students = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/")
      .then((res) => {
        console.log(res.data);
        setStudents(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/students/${id}`);
    setStudents(students.filter((s) => s.ID !== id));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex justify-center items-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-700">Students List</h1>
          <Link to="/create" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">
            Add +
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 uppercase text-sm">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {students.length > 0 ? (
                students.map((student, index) => (
                  <tr
                    key={student.ID}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="p-3">{student.Name}</td>
                    <td className="p-3">{student.Email}</td>
                    <td>
                      <Link to={`/update/${student.ID}`} className="p-2 bg-green-800 rounded-sm text-white">update</Link>
                      <button onClick={() => handleDelete(student.ID)} className="ml-2 p-2 bg-red-600 rounded-sm text-white">delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="text-center p-4 text-gray-400">
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Students;

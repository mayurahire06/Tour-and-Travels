import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:9090/api/users"); // Spring Boot API
      // if (!response.ok) throw new Error("Failed to fetch users");
      // const data = await response.json();
      console.log("users data ", response.data);
      setUsers(response.data);
      setUserCount(response.data.length);
    } catch (error) {
      console.error(error);
    }
  };

  const handlePrint = () => {
    const printDateElement = document.getElementById("printDate");
    const now = new Date();
    printDateElement.textContent = now.toLocaleString();
    window.print();
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="bg-white shadow-md py-6 mb-8">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold relative inline-block">
            User Management
            <span className="absolute bottom-0 left-0 w-12 h-1 bg-gray-900"></span>
          </h2>
        </div>
      </div>

      <div className="container mx-auto mb-10">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-lg font-semibold">
              All Users{" "}
              <span className="inline-block bg-gray-900 text-white px-3 py-1 rounded-full text-sm ml-2">
                {userCount}
              </span>
            </h5>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 border border-gray-800 text-gray-800 text-sm px-3 py-1 rounded hover:bg-gray-800 hover:text-white transition"
            >
              <i className="fas fa-print"></i> Print Records
            </button>
          </div>

          <div id="printSection" className="print-section">
            <div className="text-center mb-4 print:hidden">
              <h3 className="text-xl font-bold">User Records Report</h3>
              <p>
                Generated on <span id="printDate"></span>
              </p>
            </div>

            <div className="overflow-x-auto rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-semibold">
                      ID
                    </th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">
                      First Name
                    </th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">
                      Last Name
                    </th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">
                      Phone
                    </th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">
                      Email
                    </th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">
                      Password
                    </th>
                    {/* <th className="px-4 py-2 text-left text-sm font-semibold">
                      Security Question
                    </th> */}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {users.length > 0 ? (
                    users.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2">{user.id}</td>
                        <td className="px-4 py-2">{user.firstName}</td>
                        <td className="px-4 py-2">{user.lastName}</td>
                        <td className="px-4 py-2">{user.phone}</td>
                        <td className="px-4 py-2">{user.email}</td>
                        <td className="px-4 py-2">{user.password}</td>
                        {/* <td className="px-4 py-2">{user.question}</td> */}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-4 py-10 text-center text-gray-400"
                      >
                        No users found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="text-right mt-4 print:hidden">
              <p>Total Users: {userCount}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserList;

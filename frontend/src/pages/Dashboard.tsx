import React, { useEffect, useState } from "react";
import { ShieldCheck, User } from "lucide-react";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode"; // Make sure it's installed: npm install jwt-decode

const Dashboard: React.FC = () => {
  const username = localStorage.getItem("username") || "User"; // ✅ match with Login.tsx
  const [userRole, setUserRole] = useState("user");

  useEffect(() => {
    const token = localStorage.getItem("accessToken"); // ✅ match with Login.tsx
    if (token) {
      try {
        const decodedToken: { role: string } = jwtDecode(token);
        setUserRole(decodedToken.role);
      } catch (error) {
        console.error("Failed to decode token:", error);
      }
    }
  }, []);

  const isAdmin = userRole.toLowerCase() === "admin";

  return (
    <div className="min-h-screen shadow-lg flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-md w-full text-center border-2 transform transition duration-300 hover:scale-105 hover:shadow-xl">
        <div className="flex justify-center mb-6">
          {isAdmin ? (
            <ShieldCheck className="w-16 h-16 text-purple-600" />
          ) : (
            <User className="w-16 h-16 text-blue-600" />
          )}
        </div>

        <h1 className="text-4xl font-extrabold text-gray-800">
          Welcome, <span className="text-blue-600">{username}</span>!
        </h1>

        <p
          className={`mt-6 text-lg font-medium ${
            isAdmin ? "text-red-600" : "text-blue-600"
          }`}
        >
          You are logged in as an {isAdmin ? "Admin" : "User"}.
        </p>

        <div className="mt-8">
          <Link
            to="/todos"
            className="bg-red-400 p-3 rounded-lg text-white font-semibold inline-block"
          >
            Explore Todos
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

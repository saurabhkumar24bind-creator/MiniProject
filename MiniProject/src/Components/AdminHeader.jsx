import React from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Building } from "lucide-react";

export default function AdminHeader() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-lg hover:shadow-xl transition-shadow">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo / Title */}
        <div className="flex items-center space-x-2">
          <Building className="h-6 w-6 text-purple-600" />
          <h1 className="text-lg font-bold text-gray-800">Admin Dashboard</h1>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </button>
      </div>
    </header>
  );
}

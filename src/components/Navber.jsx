// src/components/Navbar.jsx
import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md  w-full  ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo + Name */}
          <a href="/" className="flex items-center space-x-3">
            <img
              src="/src/assets/logo.png" // replace with your logo path
              alt="Logo"
              className="h-10 w-auto"
            />
            <span className="text-xl font-bold text-gray-800">
              Career Align
            </span>
          </a>
        </div>
      </div>
    </nav>
  );
}

// src/pages/About.jsx
import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 py-16">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        About CareerAlign
      </h1>

      {/* Subheading / Tagline */}
      <p className="text-lg text-gray-600 mb-10 text-center max-w-2xl">
        Align Your Skills. Define Your Future.
      </p>

      {/* Content Section */}
      <div className="max-w-4xl bg-white shadow-md rounded-xl p-8 space-y-6">
        <p className="text-gray-700 leading-relaxed">
          <strong>CareerAlign</strong> is your ultimate partner in navigating today’s dynamic job market. 
          Our mission is simple: <strong>align your skills with your career goals</strong> so you can achieve your professional potential faster and smarter.
        </p>

        <p className="text-gray-700 leading-relaxed">
          We understand that every individual’s career path is unique. That’s why CareerAlign provides tools, insights, and personalized guidance to help you:
        </p>

        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Identify your strengths and skill gaps</li>
          <li>Optimize your resume for applicant tracking systems (ATS)</li>
          <li>Discover opportunities that match your profile</li>
          <li>Plan your next career move with confidence</li>
        </ul>

        <p className="text-gray-700 leading-relaxed">
          With CareerAlign, you don’t just apply for jobs — you <strong>strategically position yourself</strong> for success. Our platform combines modern technology, expert insights, and user-friendly design to make career development accessible for everyone.
        </p>

        <p className="text-gray-700 leading-relaxed">
          <strong>Our Vision:</strong> To empower every professional to reach their full potential by aligning skills, experience, and opportunities seamlessly.
        </p>

        <p className="text-gray-700 leading-relaxed">
          <strong>Our Promise:</strong> CareerAlign is committed to making career growth <strong>transparent, efficient, and personalized</strong> for every user.
        </p>
      </div>
    </div>
  );
}

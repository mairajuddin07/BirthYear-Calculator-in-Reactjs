import React, { useState } from "react";

export default function App() {
  const [age, setAge] = useState("");
  const [birthyear, setBirthYear] = useState(null);

  const calculaterBirthYear = () => {
    const currentYear = new Date().getFullYear();
    if (age && age > 0) {
      setBirthYear(currentYear - age);
      setAge(""); // reset input field
    } else {
      setBirthYear("Invalid age");
      setAge(""); // reset input field
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-sky-800 p-4">
      <div className="bg-gray-800/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8 w-full max-w-md text-center border border-gray-700">
        
        <h1 className="text-4xl font-extrabold text-sky-300 drop-shadow-lg mb-6">
          🎯 Birth Year Calculator
        </h1>

        <input
          type="number"
          placeholder="Enter your age..."
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="w-full p-4 mb-6 rounded-xl border border-gray-600 bg-gray-900/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:scale-105 transition-transform duration-300"
        />

        <button
          onClick={calculaterBirthYear}
          className="w-full py-3 px-6 rounded-xl font-semibold text-lg text-white 
          bg-gradient-to-r from-sky-500 via-blue-600 to-sky-500 shadow-lg 
          transform transition-all duration-500 hover:scale-110 hover:shadow-sky-400/50 hover:shadow-2xl"
        >
          🚀 Calculate
        </button>

        {birthyear && (
          <div className="mt-6 text-xl font-semibold text-sky-300 animate-fadeIn">
            Your Birth Year is:{" "}
            <span className="text-white">{birthyear}</span>
          </div>
        )}
      </div>
    </div>
  );
}

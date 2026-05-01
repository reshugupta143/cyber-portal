// src/pages/Quiz.jsx
import React, { useState } from "react";

const questions = [
  { 
    q: "Which of the following is a common sign of a phishing attack?", 
    options: ["Unexpected email asking for personal information", "Strong password usage", "Secure website with HTTPS", "Verified sender address"], 
    ans: 0 
  },
  { 
    q: "What is the main purpose of Two-Factor Authentication (2FA)?", 
    options: ["To speed up login", "To add an extra layer of security", "To store passwords", "To block all hackers"], 
    ans: 1 
  },
  { 
    q: "Which password is the strongest?", 
    options: ["password123", "Reshu2003", "R@7k#9Lp!x", "12345678"], 
    ans: 2 
  },
  { 
    q: "What should you do if you receive a suspicious email link?", 
    options: ["Click to verify", "Ignore or report it", "Reply immediately", "Forward to friends"], 
    ans: 1 
  },
  { 
    q: "Ransomware mainly affects which of the following?", 
    options: ["Internet speed", "Files and data access", "Battery life", "Screen brightness"], 
    ans: 1 
  },
  { 
    q: "Which action can help prevent identity theft?", 
    options: ["Sharing OTPs", "Using public Wi-Fi without protection", "Keeping personal information private", "Using simple passwords"], 
    ans: 2 
  },
  { 
    q: "Why is using public Wi-Fi risky?", 
    options: ["It is slower", "It can expose your data to hackers", "It consumes more battery", "It blocks websites"], 
    ans: 1 
  },
  { 
    q: "What is a secure way to verify a website?", 
    options: ["Check for HTTPS and a lock icon", "Trust any link", "Ignore URL", "Check only design"], 
    ans: 0 
  },
  { 
    q: "Why are software updates important?", 
    options: ["They change UI only", "They add security patches", "They delete files", "They slow down system"], 
    ans: 1 
  },
  { 
    q: "Which of the following is a safe password practice?", 
    options: ["Using same password everywhere", "Sharing passwords with friends", "Using a password manager", "Writing password publicly"], 
    ans: 2 
  },
];

const Quiz = () => {
  const [score, setScore] = useState(0);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (idx) => setSelected(idx);

  const handleNext = () => {
    if (selected === null) return;
    if (selected === questions[current].ans) setScore(score + 1);

    if (current === questions.length - 1) {
      const confirmSubmit = window.confirm("Do you want to submit the quiz?");
      if (confirmSubmit) setShowResult(true);
    } else {
      setCurrent(current + 1);
      setSelected(null);
    }
  };

  if (showResult) {
    return (
      <div className="p-8 text-center text-3xl font-bold bg-gray-100 min-h-screen flex flex-col justify-center items-center">
        🎉 Your Score: {score}/{questions.length} 🎉
      </div>
    );
  }

  return (
    <div className="p-6 max-w-xl mx-auto min-h-screen bg-gray-100 flex flex-col justify-center">
      {/* Progress bar */}
      <div className="mb-6">
        <div className="text-center font-medium mb-2">
          Question {current + 1} of {questions.length}
        </div>
        <div className="w-full h-3 bg-gray-300 rounded">
          <div
            className="h-3 bg-green-500 rounded transition-all duration-500"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question card */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">{questions[current].q}</h2>
        <div className="space-y-4">
          {questions[current].options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionClick(idx)}
              className={`w-full flex justify-between items-center p-4 rounded-lg text-left transition
                ${selected === idx
                  ? "bg-blue-600 text-white shadow-md scale-105"
                  : "bg-blue-500 text-white hover:bg-blue-600 hover:scale-105"} `}
            >
              <span>{opt}</span>
              {selected === idx && <span className="text-white text-xl font-bold animate-pulse">&#10003;</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Next/Submit button */}
      <button
        onClick={handleNext}
        disabled={selected === null}
        className={`mt-6 w-full p-4 rounded-lg font-bold transition
          ${selected === null ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"} `}
      >
        {current === questions.length - 1 ? "Submit Quiz" : "Next Question"}
      </button>
    </div>
  );
};

export default Quiz;
import React from "react";
import { useNavigate } from "react-router-dom";

const topics = [
  { id: 1, title: "Online Safety", desc: "Learn how to stay safe while browsing the internet." },
  { id: 2, title: "Cyber Threats", desc: "Understand common cyber attacks like malware and phishing." },
  { id: 3, title: "Password Security", desc: "Create and manage strong passwords effectively." },
  { id: 4, title: "Social Media Safety", desc: "Protect your privacy on social platforms." },
  { id: 5, title: "Email Safety", desc: "Identify and avoid email scams and phishing." },
  { id: 6, title: "Mobile Security", desc: "Keep your smartphone and apps secure." },
  { id: 7, title: "Network Security", desc: "Learn how to use secure Wi-Fi and networks." },
  { id: 8, title: "Cyber Crime Reporting", desc: "Know how and where to report cyber crimes." },
  { id: 9, title: "Case Studies", desc: "Explore real-world cyber crime examples." },
];

const Home = () => {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="pt-24 px-4 sm:px-6 md:px-8 bg-gray-100 min-h-screen">
      
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold">
          Welcome {user} 👋
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout 🚪
        </button>
      </div>

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-10 text-center">
        Cyber Crime Awareness
      </h1>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <div
            key={topic.id}
            onClick={() => navigate(`/topic/${topic.id}`)}
            className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition duration-300 cursor-pointer"
          >
            <h2 className="text-lg sm:text-xl font-semibold mb-2">
              {topic.title}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              {topic.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
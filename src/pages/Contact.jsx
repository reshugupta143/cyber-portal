import React from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white pt-24 px-4">

      {/* Top Bar */}
      <div className="max-w-5xl mx-auto flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Contact Us</h2>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
        >
          Logout 🚪
        </button>
      </div>

      {/* Card */}
      <div className="max-w-5xl mx-auto bg-gray-800 rounded-2xl shadow-lg p-8 grid md:grid-cols-2 gap-8">

        {/* Left Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-blue-400">
            Get in Touch
          </h3>

          <p className="text-gray-300">
            If you face any cyber crime issue, feel free to contact us or report immediately.
          </p>

          <div className="space-y-2">
            <p>📞 Helpline: <span className="text-blue-400">1930</span></p>
            <p>📧 Email: support@cyber.com</p>
            <p>🌐 Website: cybercrime.gov.in</p>
          </div>
        </div>

        {/* Right Form */}
        <form className="space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-700 focus:outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-700 focus:outline-none"
          />

          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-gray-700 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg transition"
          >
            Send Message
          </button>

        </form>

      </div>
    </div>
  );
}

export default Contact;
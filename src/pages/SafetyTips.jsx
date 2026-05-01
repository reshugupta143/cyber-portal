

import React from "react";

const tips = [
  "Use strong and unique passwords with a mix of letters, numbers, and symbols to protect your accounts from unauthorized access.",
  "Enable Two-Factor Authentication (2FA) to add an extra layer of security beyond just your password.",
  "Avoid clicking on unknown or suspicious links, as they may lead to phishing sites or malware downloads.",
  "Keep your software, apps, and antivirus updated regularly to fix security vulnerabilities and bugs.",
  "Be careful while sharing personal information online, especially on social media or unknown websites.",
  "Use secure Wi-Fi networks and avoid accessing sensitive accounts on public or open networks.",
  "Regularly review your account activity and report any unusual or suspicious behavior immediately."
];

const SafetyTips = () => {
  return (
    <div className="pt-24 px-4 sm:px-6 md:px-12 lg:px-24 bg-gray-100 min-h-screen">
      
      {/* Title */}
      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-center text-blue-800">
        Online Safety Tips
      </h2>

      {/* Scrollable Container */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-5 sm:p-6 h-[350px] sm:h-[400px] md:h-[450px] overflow-y-auto">
        
        <ul className="list-disc list-inside space-y-4 text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
          {tips.map((tip, idx) => (
            <li
              key={idx}
              className="hover:text-blue-600 transition duration-200"
            >
              {tip}
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
};

export default SafetyTips;
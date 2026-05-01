import React from "react";

const crimes = [
  {
    title: "Phishing",
    desc: "Fraudulent emails or websites designed to steal sensitive information like passwords and bank details.\nUsers are tricked into clicking fake links that look legitimate."
  },
  {
    title: "Hacking",
    desc: "Unauthorized access to computer systems or accounts by exploiting vulnerabilities.\nHackers can steal, modify, or delete important data."
  },
  {
    title: "Identity Theft",
    desc: "Stealing personal information such as Aadhaar or bank details for fraud.\nAttackers use this data to perform illegal activities in your name."
  },
  {
    title: "Ransomware",
    desc: "Malicious software that locks your files or system and demands payment.\nUsers lose access to their data until a ransom is paid."
  },
  {
    title: "Cyberbullying",
    desc: "Using the internet to harass, threaten, or humiliate someone.\nCommon on social media, messaging apps, and gaming platforms."
  },
  {
    title: "Malware",
    desc: "Software designed to damage or disrupt systems like viruses or spyware.\nIt can steal data, track activity, or slow down devices."
  },
  {
    title: "Online Fraud",
    desc: "Scams involving fake shopping sites, job offers, or lottery messages.\nVictims are tricked into sending money or sharing sensitive details."
  },
  {
    title: "Data Breach",
    desc: "Unauthorized access to confidential data stored by companies.\nLeaked data may include passwords and financial information."
  },
  {
    title: "Man-in-the-Middle Attack",
    desc: "An attacker secretly intercepts communication between users.\nSensitive data can be stolen during transmission."
  },
];

const CyberCrimes = () => {
  return (
    <div className="pt-24 px-4 sm:px-6 md:px-10 bg-gray-100 min-h-screen">
      
      {/* Title */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center">
        Types of Cyber Crimes
      </h2>

      {/* Scrollable Container */}
      <div className="max-w-7xl mx-auto h-[450px] sm:h-[500px] md:h-[550px] overflow-y-auto pr-2">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {crimes.map((crime, idx) => (
            <div
              key={idx}
              className="bg-white p-5 sm:p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <h3 className="font-semibold text-base sm:text-lg md:text-xl mb-3">
                {crime.title}
              </h3>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {crime.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CyberCrimes;
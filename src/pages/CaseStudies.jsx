import React from "react";
import { useNavigate } from "react-router-dom";

const cases = [
  { id: 1, title: "Fake Job Scam", desc: "Fake job offers asking for registration fees and documents." },
  { id: 2, title: "Phishing Email", desc: "Emails trick users into entering login credentials on fake sites." },
  { id: 3, title: "Social Media Hack", desc: "Accounts hacked and used to send fraud messages." },
  { id: 4, title: "Online Shopping Fraud", desc: "Fake websites offering products at very low prices." },
  { id: 5, title: "OTP Scam", desc: "Scammers trick users into sharing OTP for transactions." },
  { id: 6, title: "UPI Fraud", desc: "Fraudsters send payment requests instead of receiving money." },
  { id: 7, title: "Lottery Scam", desc: "Fake messages claiming you won a lottery prize." },
  { id: 8, title: "Fake Customer Care", desc: "Fake support numbers used to steal bank details." },
  { id: 9, title: "Data Breach Case", desc: "Personal data leaked due to weak security systems." },
];

const CaseStudies = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-24 px-4 sm:px-6 md:px-12 bg-gray-100 min-h-screen">
      
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
        Case Studies
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cases.map((c) => (
          <div
            key={c.id}
            onClick={() => navigate(`/case/${c.id}`)}
            className="bg-white p-6 rounded-xl shadow-md hover:scale-105 transition cursor-pointer"
          >
            <h3 className="font-bold text-lg md:text-xl mb-2">
              {c.title}
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              {c.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseStudies;
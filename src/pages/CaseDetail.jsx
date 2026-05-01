import React from "react";
import { useParams, Link } from "react-router-dom";

const caseData = {
  1: {
    title: "Fake Job Scam",
    content: `Scammers post fake job offers with attractive salaries. 
They ask candidates to pay registration or training fees.

After payment, no job is provided and contact is lost.

Lesson:
Never pay for job opportunities. Verify companies before applying.`
  },

  2: {
    title: "Phishing Email",
    content: `Users receive emails pretending to be from banks or companies.
They are asked to click links and enter login details.

The website is fake and steals credentials.

Lesson:
Check sender email and URL carefully before clicking links.`
  },

  3: {
    title: "Social Media Hack",
    content: `Weak passwords allow hackers to access accounts.
They send messages asking friends for money.

People trust the account and fall into scams.

Lesson:
Use strong passwords and enable 2FA for protection.`
  },

  4: {
    title: "Online Shopping Fraud",
    content: `Fake websites offer products at very cheap prices.
Users pay but never receive the product.

These sites disappear after collecting money.

Lesson:
Shop only from trusted websites with reviews.`
  },

  5: {
    title: "OTP Scam",
    content: `Scammers call pretending to be bank officials.
They ask for OTP to “verify” transactions.

Sharing OTP gives them access to your money.

Lesson:
Never share OTP with anyone, even bank employees.`
  },

  6: {
    title: "UPI Fraud",
    content: `Fraudsters send payment requests instead of sending money.
Users mistakenly approve the request.

Money gets deducted instantly.

Lesson:
Always check before approving UPI requests.`
  },

  7: {
    title: "Lottery Scam",
    content: `Victims receive messages saying they won a lottery.
They are asked to pay a fee to claim the prize.

No prize is given after payment.

Lesson:
Ignore such messages; genuine lotteries don’t ask fees.`
  },

  8: {
    title: "Fake Customer Care",
    content: `Fake support numbers appear on search engines.
Users call and share personal or bank details.

Scammers misuse this information.

Lesson:
Use official websites to find customer care numbers.`
  },

  9: {
    title: "Data Breach Case",
    content: `Company databases are hacked due to weak security.
User data like emails and passwords get leaked.

This data is used for further attacks.

Lesson:
Use unique passwords and monitor your accounts regularly.`
  }
};

const CaseDetail = () => {
  const { id } = useParams();
  const data = caseData[id];

  if (!data) {
    return <p className="text-center mt-10">Case not found</p>;
  }

  return (
    <div className="pt-24 px-4 md:px-12 max-w-3xl mx-auto">
      
      <Link to="/cases" className="text-blue-500 font-semibold">
        ← Back
      </Link>

      <div className="bg-white p-6 mt-4 rounded-xl shadow-md">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          {data.title}
        </h2>

        <p className="text-gray-700 whitespace-pre-line leading-relaxed">
          {data.content}
        </p>
      </div>
    </div>
  );
};

export default CaseDetail;
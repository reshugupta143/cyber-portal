import React, { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { gsap } from "gsap";

const topicsContent = {
  1: {
    title: "Online Safety",
    content: `In today’s world, the internet is a big part of our lives. We use it to chat, study, shop, and play games. But with the benefits come risks. Online safety is about protecting yourself, your personal information, and your devices from harm.

1. Protect Your Personal Information
Never share personal details like your full name, address, phone number, or passwords online.
Use strong passwords with letters, numbers, and symbols. Change them regularly.
Keep your social media profiles private and limit what strangers can see.

2. Think Before You Click
Don’t open emails, links, or messages from unknown sources. They may contain viruses or scams.
Avoid downloading apps or files from untrusted websites.

3. Be Careful on Social Media
Don’t accept friend requests from strangers.
Avoid sharing your location or school/work details publicly.
Remember that anything you post online can stay forever.

4. Avoid Cyberbullying
Don’t post mean comments or messages.
If someone bullies you online, block and report them.
Talk to a trusted adult if you feel unsafe.

5. Safe Gaming and Apps
Play games with people you know, not strangers.
Check app permissions; some apps ask for more information than they need.
Always update your games and apps to protect against security risks.

6. Use Secure Devices and Networks
Keep your devices updated with the latest software.
Use antivirus software and firewalls.
Avoid using public Wi-Fi for sensitive activities like banking.

7. Think Critically
Not everything online is true. Check facts before believing or sharing.
Be aware of scams, fake profiles, and phishing messages.`
  },

  2: {
    title: "Cyber Threats",
    content: `Cyber threats are risks that can harm your devices, data, or privacy. Understanding them helps you stay safe.

1. Phishing
Fake emails or messages designed to steal personal information.
Never click links or provide info without verifying the sender.

2. Hacking
Unauthorized access to your accounts or devices.
Use strong passwords, two-factor authentication, and updated software.

3. Malware
Malicious software like viruses, worms, or spyware.
Avoid downloading files from untrusted sources.

4. Ransomware
Software that locks your files until you pay money.
Regularly backup your data and avoid suspicious downloads.

5. Identity Theft
When someone steals your personal info to commit fraud.
Monitor accounts regularly and protect personal information.`
  },

  3: {
    title: "Password Security",
    content: `Passwords are your first line of defense online. Keeping them strong is essential.

1. Strong Passwords
Use a mix of letters, numbers, and symbols.
Avoid easy passwords like “123456” or your name.

2. Change Regularly
Update passwords every few months.
Don’t reuse the same password for multiple accounts.

3. Two-Factor Authentication (2FA)
Adds an extra layer of security using SMS, email, or apps.
Always enable 2FA where possible.

4. Password Managers
Use password managers to store complex passwords securely.
Never write passwords on paper or share them online.`
  },

  4: {
    title: "Social Media Safety",
    content: `Social media is fun but can expose you to risks. Protect yourself with smart practices.

1. Privacy Settings
Adjust who can see your posts, photos, and stories.
Limit access to friends or trusted contacts only.

2. Avoid Unknown Links
Never click links from strangers or suspicious accounts.
Be cautious with messages asking for personal info.

3. Sharing Cautiously
Avoid posting personal details like your location or travel plans.
Think before sharing sensitive information online.

4. Reporting & Blocking
Block and report users who harass or spam you.
Keep conversations polite and safe.`
  },

  5: {
    title: "Email Safety",
    content: `Emails can carry scams, phishing attacks, and malware. Follow these tips to stay safe:

1. Verify Senders
Check the email address carefully before opening attachments or links.
Be wary of emails claiming urgent action.

2. Avoid Unknown Attachments
Never download attachments from untrusted sources.
Scan attachments with antivirus software.

3. Protect Sensitive Info
Never share passwords, bank details, or personal info via email.
Use official websites for sensitive tasks.

4. Phishing Awareness
Be alert for emails with fake logos, spelling errors, or suspicious requests.
Report phishing attempts to your email provider.`
  },

  6: {
    title: "Mobile Security",
    content: `Your phone contains personal data and needs protection.

1. Screen Locks
Always use PINs, patterns, or fingerprint locks.
Do not leave your phone unlocked in public.

2. Update Apps & OS
Install updates regularly to fix security vulnerabilities.
Avoid using outdated software.

3. Avoid Unknown Downloads
Do not install apps from unofficial stores.
Check app reviews and permissions before downloading.

4. Public Wi-Fi Safety
Avoid logging into sensitive accounts on public Wi-Fi.
Use VPN for secure connections.`
  },

  7: {
    title: "Network Security",
    content: `Networks connect your devices to the internet, but unsecured networks can be risky.

1. Secure Wi-Fi
Use strong passwords for home Wi-Fi.
Change default router passwords regularly.

2. Firewalls
Enable firewall on your devices and routers.
Helps prevent unauthorized access.

3. Monitor Devices
Check connected devices regularly to detect unknown users.
Disconnect suspicious devices immediately.

4. Public Wi-Fi Caution
Avoid sensitive tasks like banking or shopping on public networks.
Use VPN for safer connections.`
  },

  8: {
    title: "Cyber Crime Reporting",
    content: `If you encounter cyber crimes, reporting is crucial.

1. Recognize the Crime
Identify scams, phishing, hacking, or fraud attempts.
Keep evidence like screenshots or emails.

2. Report Authorities
Report incidents to local cyber crime units or online portals.
Provide all evidence accurately.

3. Follow Up
Stay in touch with authorities for updates.
Avoid sharing evidence publicly.`
  },

  9: {
    title: "Case Studies",
    content: `Learning from real incidents helps improve online safety.

1. Identity Theft Cases
Understand how attackers stole personal info and what could have prevented it.

2. Phishing Attacks
Learn from examples of phishing emails and fake websites.

3. Data Breaches
Study how companies lost user data and the security gaps involved.

4. Lessons Learned
Apply practical tips from these cases to protect your own accounts and devices.`
  },
};


const TopicDetail = () => {
  const { id } = useParams();
  const contentRef = useRef();
  const topic = topicsContent[id];

  useEffect(() => {
    if (contentRef.current) {
      gsap.from(contentRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
      });
    }
  }, [id]);

  if (!topic) {
    return <p className="text-center mt-10">Topic not found.</p>;
  }

  return (
    <div className="pt-24 px-4 sm:px-6 bg-gray-100 min-h-screen">
      
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        
        {/* Back Button */}
        <Link
          to="/"
          className="text-blue-500 font-semibold mb-4 inline-block"
        >
          ← Back to Topics
        </Link>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold mb-4">
          {topic.title}
        </h1>

        {/* Scrollable Content */}
        <div
          ref={contentRef}
          className="h-[400px] sm:h-[450px] md:h-[500px] overflow-y-auto pr-2 space-y-4 text-gray-700 leading-relaxed"
        >
          {topic.content.split("\n").map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>

      </div>
    </div>
  );
};

export default TopicDetail;
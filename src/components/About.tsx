import React from 'react';
import { Code, Coffee, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="max-w-12xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-blue-400">Innovate Bank</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            InnovateBank is a trusted regional bank with over 75 years of experience serving individuals, families, and small businesses across three states. We combine the reliability of traditional banking with modern digital solutions to deliver convenient, secure, and intuitive financial experiences.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="space-y-6 text-center">
             <div className="space-y-4">
      <h2 className="text-4xl font-semibold text-white text-center ">
        Services We Provide
      </h2>

      <ul className="text-gray-300 text-lg leading-relaxed space-y-2">
        <li>Personal & Business Loans – Quick applications, transparent eligibility checks, and real-time status tracking</li>
        <li>Savings & Current Accounts – Flexible account options with digital access</li>
        <li>Digital Payments & Transfers – Fast, secure, and easy money movement</li>
        <li>Customer Support – In-app assistance, branch support, and relationship managers</li>
      </ul>
    </div>
            
            <div className="space-y-4">
      {/* <h2 className="text-4xl font-semibold text-white text-center ">
        How Our Workflow Works
      </h2>

      <ul className="text-gray-300 text-lg leading-relaxed space-y-2">
        <li>Explore & Choose – Customers discover products and compare options based on their needs</li>
        <li>Apply Digitally – Simple forms, minimal documentation, and guided steps</li>
        <li>Verify & Review – Secure verification and instant validation where possible</li>
        <li>Track Progress – Real-time updates and notifications at every stage</li>
        <li>Approve & Manage – Quick decisions and easy account or loan management post-approval</li>
      </ul> */}
    </div>

           
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
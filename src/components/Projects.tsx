import React from 'react';
import { ExternalLink, Github, Code2 } from 'lucide-react';
import Loan from '../assets/Loan.jpeg';
import UPI from '../assets/UPI.jpeg';
import FD from '../assets/FD.jpeg';
import NetBank from '../assets/NetBank.jpeg';
import Ewallet from '../assets/e-Wallet.jpeg';
import CreditScore from '../assets/CreditScore.jpeg';

const Projects = () => {
  const projects = [
    {
      title: "Apply for Loan",
      description: 'Turn your dreams into reality with our flexible and affordable loan solutions. Quick approval and competitive interest rates.',
      image: Loan, 
      // tech: ['Python', 'Gemini', 'React', 'FastAPI', 'MongoDB'],
      
    },
    {
      title: 'UPI Services',
      description: 'Unified Payments Interface for modern banking. Send money using just your mobile number, fast and secure.',
      image: UPI, 
      // tech: ['React', 'Flask', 'MongoDB', 'Socket.io', 'ML'],
      
    },
    {
      title: 'FD/RD Services',
      description: 'Grow your savings with guaranteed returns. Flexible tenures and competitive interest rates for secure wealth building.',
      image: FD,
      // tech: ['Next.js', 'TypeScript', 'Gemini', 'Shadcn', 'OpenAI'],
     
    },
    {
      title: 'Bank Transfer',
      description: 'Send money instantly to any account. Minimal fees, maximum security for domestic and international transfers.',
      image: NetBank,
      // tech: ['HTML', 'Django', 'CSS', 'Javascript', 'sqlite.db'],
      
    },
    {
      title: 'E-Wallet',
      description: 'Secure digital wallet for your smartphone. Store funds, make instant payments with encryption and fraud protection.',
      image: Ewallet,
      // tech: ['React', 'WebGL', 'Three.js', 'Javascript', 'Flask'],
      
    },
    {
      title: 'Credit Score',
      description: 'Track your credit score in real-time. Understand factors that influence your creditworthiness and improve your profile.',
      image: CreditScore,
      // tech: ['Python', 'Scikit-learn', 'Flask', 'React', 'MongoDB'],
      github: 'https://github.com/Arpit-nx/Project_Movie_Recommender',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-800/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-teal-400">Our Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Comprehensive banking solutions designed to simplify your financial life, enhance security, and provide convenient access to banking whenever and wherever you need it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-gray-800/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-gray-700/50 hover:border-teal-500/30 transition-all duration-300 hover:transform hover:scale-105">
              <div className="relative overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-48 bg-gradient-to-br from-teal-500/20 to-blue-500/20 flex items-center justify-center">
                    <div className="text-center">
                      <Code2 className="w-12 h-12 text-teal-400 mx-auto mb-2" />
                      <p className="text-gray-400 text-sm">Project Image</p>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-teal-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
               
                
                {/* <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors duration-300"
                  >
                    
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors duration-300"
                  >
                    
                  </a>
                </div> */}
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
};

export default Projects;
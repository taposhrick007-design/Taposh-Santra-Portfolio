/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Mail, 
  Linkedin, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Trophy, 
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Award,
  Users,
  TrendingUp,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';

const TaposhSantraPortfolio = () => {
  const skills = [
    "HR Operations", "Employee Onboarding", "Training Delivery", 
    "Performance Mentoring", "Stakeholder Management", "Process Improvement",
    "Communication", "Problem Solving", "Time Management", "Teamwork",
    "Active Listening", "Motivation"
  ];

  const achievements = [
    {
      title: "Process Efficiency Boost",
      description: "Increased process efficiency by 20% through streamlined workflows.",
      icon: <TrendingUp className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Team Leadership Success",
      description: "Managed a team of 5 to deliver project on time.",
      icon: <Users className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Cost Reduction Achievement",
      description: "Reduced project costs by 10% via strategic resource allocation.",
      icon: <Zap className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Employee Training Initiative",
      description: "Trained 15 new employees, enhancing team productivity.",
      icon: <Award className="w-6 h-6 text-blue-600" />
    }
  ];

  const experience = [
    {
      role: "Information Process Enabler",
      company: "Tata Consultancy Services",
      period: "04/2023 - 09/2025",
      location: "Kolkata, India",
      details: [
        "Led process training sessions for a cohort of 20+ employees, directly supporting the L&D function.",
        "Successfully mentored 5+ new hires, facilitating their smooth onboarding and integration.",
        "Conducted detailed quality checks to ensure compliance with operational standards.",
        "Managed communication for high-volume accounts (1000+ customers), resolving complex queries.",
        "Identified system leakages and raised 50+ tickets to streamline workflows."
      ]
    }
  ];

  const education = [
    {
      degree: "Master of Business Administration - MBA",
      specialization: "Human Resources Management and Marketing",
      institution: "Jain (Deemed-to-be University)",
      period: "01/2022 - 12/2024"
    },
    {
      degree: "Bachelor of Business Administration - BBA",
      specialization: "Marketing",
      institution: "ARKA JAIN UNIVERSITY, Jamshedpur, Jharkhand",
      period: "01/2018 - 12/2021"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight text-slate-900">TS.</div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
            <a href="#achievements" className="hover:text-blue-600 transition-colors">Achievements</a>
            <a href="#education" className="hover:text-blue-600 transition-colors">Education</a>
          </div>
          <a 
            href="mailto:taposhrick007@gmail.com"
            className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-all shadow-sm hover:shadow-md"
          >
            Contact Me
          </a>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-24">
        {/* Hero Section */}
        <section id="about" className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold tracking-wider uppercase rounded-full mb-4">
              Available for HR & Talent Acquisition Roles
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Taposh Santra
            </h1>
            <p className="text-xl text-blue-600 font-medium mb-6">
              MBA specializing in Human Resource Management
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
              MBA Graduate with over 2 years of corporate experience in process enablement and team support. 
              Proven ability in employee onboarding, training delivery, and performance mentoring. 
              Passionate about leveraging strong communication skills to drive organizational excellence.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 text-slate-600 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
                <Mail className="w-4 h-4" />
                <span className="text-sm">taposhrick007@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+91-9835417900</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Jamshedpur, India</span>
              </div>
            </div>

            <div className="flex gap-4">
              <a 
                href="https://linkedin.com/in/taposh-santra-28b43a220" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-900 font-semibold hover:text-blue-600 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn Profile
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center p-12">
              <div className="text-center">
                <div className="w-24 h-24 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6">
                  <Briefcase className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">2+ Years Experience</h3>
                <p className="text-slate-500">Corporate Process Enablement & Mentoring</p>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-600/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-indigo-600/10 rounded-full blur-2xl"></div>
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Professional Experience</h2>
            <div className="h-px bg-slate-200 flex-grow"></div>
          </div>
          
          <div className="space-y-12">
            {experience.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-[250px_1fr] gap-8"
              >
                <div>
                  <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-1">{exp.period}</p>
                  <p className="text-slate-500 flex items-center gap-1 text-sm">
                    <MapPin className="w-3 h-3" /> {exp.location}
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{exp.role}</h3>
                  <p className="text-lg text-slate-600 mb-6 font-medium">{exp.company}</p>
                  <ul className="space-y-4">
                    {exp.details.map((detail, i) => (
                      <li key={i} className="flex gap-3 text-slate-600 leading-relaxed">
                        <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Key Achievements</h2>
            <div className="h-px bg-slate-200 flex-grow"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Skills & Education Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          {/* Skills */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl font-bold tracking-tight">Core Competencies</h2>
              <div className="h-px bg-slate-200 flex-grow"></div>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, idx) => (
                <span 
                  key={idx}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-full hover:border-blue-300 hover:bg-blue-50 transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Education */}
          <section id="education">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl font-bold tracking-tight">Education</h2>
              <div className="h-px bg-slate-200 flex-grow"></div>
            </div>
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1">
                    <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-indigo-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{edu.degree}</h4>
                    <p className="text-sm text-blue-600 font-medium">{edu.specialization}</p>
                    <p className="text-sm text-slate-500 mt-1">{edu.institution}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">{edu.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Call to Action */}
        <section className="bg-slate-900 rounded-[2rem] p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to bring value to your HR team?</h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto text-lg">
              I am currently seeking opportunities in HR Generalist or Talent Acquisition roles where I can apply my MBA knowledge and corporate experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:taposhrick007@gmail.com"
                className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg"
              >
                Send an Email
              </a>
              <a 
                href="https://linkedin.com/in/taposh-santra-28b43a220"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 text-white backdrop-blur-md px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all border border-white/10"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
          {/* Decorative background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl -ml-32 -mb-32"></div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-400 text-sm">
            © 2026 Taposh Santra. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="https://linkedin.com/in/taposh-santra-28b43a220" className="text-slate-400 hover:text-blue-600 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:taposhrick007@gmail.com" className="text-slate-400 hover:text-blue-600 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TaposhSantraPortfolio;

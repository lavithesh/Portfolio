import React from "react";
import { motion } from "framer-motion";

const About: React.FC = () => {
  return (
    <section id="about" className="py-12">
      <motion.h2
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-2xl text-purple-600 font-bold"
      >
        About Me
      </motion.h2>
      <div className="mt-6 grid md:grid-cols-2 gap-8 items-start">
        <div className="text-gray-600">
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/40 shadow backdrop-blur">
              <h4 className="font-semibold text-black">
                <strong>Professional Summary</strong>
              </h4>
              <p className="leading-relaxed">
                I am a Information Science Engineering student with a strong
                foundation in C, Java, and SQL. I enjoy building end-to-end
                applications and learning new technologies. I have completed
                internships where I worked with Azure AI services and developed
                practical solutions.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/40 shadow backdrop-blur ">
              <h4 className="font-semibold text-black">
                <strong>Experience & Internships</strong>
              </h4>
              <ol className="mt-2 text-gray-600 list-decimal list-inside space-y-2">
                <li>
                  <strong>Samagra Technology</strong> — Internship
                  Full Stack & AI Developer Intern (Jun–Aug 2024).  
                  Worked with AI fundamentals and built an AI-integrated e-commerce platform.
                </li>
                <li>
                  <strong>Codelab Systems Internship</strong> — Data Analyst Intern (Sep–Dec 2024).  
                  Worked on data analysis projects using tools like Python, Pandas, Power BI, and Excel.
                </li>
              </ol>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-white/40 shadow backdrop-blur">
            <h4 className="font-semibold text-black">
              <strong>Education </strong>
            </h4>
            <ul className="mt-2 text-gray-600 list-disc list-inside space-y-2">
              <li>
                <strong>Srinivas Institute of Technology Manglore</strong> — B.E
                in ISE (8.5/10.0)
              </li>
              <li>
                <strong>Govt HSS Puthur</strong> — PCMC (87%)
              </li>
              <li>
                <strong>GHS Soorambail</strong> — Secondary (97%)
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-white/40 shadow backdrop-blur">
            <h4 className="font-semibold text-black">
              <strong> Certifications & Training </strong>
            </h4>
            <ul className="text-gray-600 mt-2  list-disc list-inside space-y-2">
              <li><b>Java Full Stack Course</b> – Jspiders Rajajinagar</li>
              <li>
                <b>Data Analytics</b> – (ITS) </li>
              <li><b>IT Specialist in Python</b> – Certiport / Python Institute</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;



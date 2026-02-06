import React, { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";

function About() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <>
      <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20 z-0">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)",
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>

        {/* Floating Gradient Blobs */}
        <div className="absolute inset-0 z-0">
          <div className="absolute w-80 h-80 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse top-20 left-16"></div>
          <div className="absolute w-72 h-72 bg-gradient-to-r from-pink-500/10 to-orange-500/10 rounded-full blur-3xl animate-pulse bottom-16 right-20"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
          <div
            className={
              "text-center mb-16 transition-all duration-1000 " +
              (isLoaded
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10")
            }
          >
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
              About{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                ChaiCode
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              ChaiCode is a next-generation coding platform helping aspiring
              developers break into the tech industry. We empower students with
              the skills, guidance, and real-world experience needed to thrive.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {[
              {
                title: "🚀 Our Mission",
                desc: "We aim to make high-quality tech education accessible to all, focusing on hands-on learning, mentorship, and real-world skills.",
              },
              {
                title: "🌏 Global Impact",
                desc: "With learners from 50+ countries, we help students around the globe unlock opportunities in the world of technology.",
              },
              {
                title: "👨‍🏫 World-Class Instructors",
                desc: "Our mentors and instructors bring experience from top tech companies like Google, Microsoft, and Amazon to your screen.",
              },
              {
                title: "💼 Career Focus",
                desc: "We offer career guidance, resume prep, mock interviews, and direct links to job opportunities. Education that ends in employment.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:border-white/20 transition duration-300"
              >
                <h3 className="text-2xl font-semibold text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>No Prior Experience Required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>100% Project-Based Learning</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>Live Mentorship & Support</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;

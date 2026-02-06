import React from 'react'

function Courses() {
    const courses = [
  {
    title: "Full Stack Web Development",
    description: "Learn HTML, CSS, JavaScript, React, Node.js, MongoDB & more.",
    level: "Beginner to Advanced",
  },
  {
    title: "Backend with Node.js",
    description: "Master REST APIs, Express, MongoDB, JWT, file uploads, and scalable architecture.",
    level: "Intermediate",
  },
  {
    title: "JavaScript Mastery",
    description: "Understand core JavaScript concepts with real-world projects.",
    level: "Beginner",
  },
  {
    title: "Frontend with React",
    description: "Build dynamic UI with React, hooks, context API, routing, and performance tips.",
    level: "Intermediate",
  },
]
  return (
    <>
     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl w-full">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
          Explore Our <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Courses</span>
        </h1>

        {/* Subtext */}
        <p className="text-center text-gray-300 mb-10 max-w-xl mx-auto">
          Choose from a range of hands-on, project-based courses tailored for your full-stack journey.
        </p>

        {/* Course Cards */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg text-white hover:shadow-purple-700 transition-all duration-300"
            >
              <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
              <p className="text-gray-300 mb-3">{course.description}</p>
              <span className="text-sm px-3 py-1 bg-purple-700/60 rounded-full">
                {course.level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  )
}

export default Courses
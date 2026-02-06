import React from 'react'

function Contact() {
  return (
    <>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 py-20">
      <div className="max-w-2xl w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl p-10 text-white">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
          Get in <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Touch</span>
        </h1>

        {/* Description */}
        <p className="text-center text-gray-300 mb-10">
          Have questions, feedback, or collaboration ideas? Fill out the form below to reach out!
        </p>

        {/* Contact Form */}
        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="space-y-6"
        >
          {/* Web3Forms Access Key */}
          <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />

          {/* Name */}
          <div>
            <label className="block mb-1 text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              required
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Your full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="you@example.com"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block mb-1 text-sm font-medium">Message</label>
            <textarea
              name="message"
              required
              rows="5"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Write your message here..."
            ></textarea>
          </div>

          {/* reCAPTCHA (optional) */}
          {/* <div className="mt-4">
            <div className="g-recaptcha" data-sitekey="YOUR_SITE_KEY"></div>
          </div> */}

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 transition-colors duration-200 px-4 py-2 rounded-lg font-semibold"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div></>
  )
}

export default Contact
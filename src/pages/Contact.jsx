import Header from "@/components/layout/Header";
import React from "react";
import Footer from "./Footer";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-600">
      <Header />

      <main className="max-w-4xl mx-auto py-16 px-4 space-y-12 text-white">
        <h1 className="text-4xl font-bold text-center">Contact Us</h1>
        <p className="text-center text-white/80 max-w-2xl mx-auto">
          Have a question, feedback, or need support? Reach out to us using the details below, and we’ll get back to you as soon as possible.
        </p>

        {/* Contact Info */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 shadow-xl space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-2">Email</h2>
            <p className="text-white/80">kuldeeprautela007@gmail.com</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">Phone</h2>
            <p className="text-white/80">+91 8126 2588 97</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">Address</h2>
            <p className="text-white/80">
              Civil Engineering Department IIT indore
            </p>
          </div>
        </div>

        {/* Optional Contact Form */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 shadow-xl space-y-6">
          <h2 className="text-2xl font-semibold">Send a Message</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Name</label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-md bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                className="w-full px-4 py-2 rounded-md bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Message</label>
              <textarea
                rows={4}
                className="w-full px-4 py-2 rounded-md bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Write your message here..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-white text-blue-800 font-semibold px-6 py-2 rounded-md hover:bg-gray-100 transition"
            >
              Send
            </button>
          </form>
        </div>
      </main>
      <Footer/>
    </div>
  );
};

export default Contact;

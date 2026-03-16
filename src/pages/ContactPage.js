// src/pages/ContactPage.js
import React from 'react';
import backgroundImage from '../assets/cn1.jfif'; // Update the path as needed

const ContactPage = () => (
  <div className="w-full min-h-screen flex flex-col">
    <div
      className="flex-grow bg-cover bg-center flex flex-col"
      style={{ backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="flex-grow flex items-center justify-center pt-16">
        <div className="bg-opacity-80 backdrop-blur-md p-8 rounded-lg text-white max-w-md w-full mx-4 shadow-lg bg-transparent border border-white">
          <h1 className="text-4xl font-bold mb-8 text-center">Contact Us</h1>
          <div className="text-center mb-8">
            <p className="text-lg">
              TextFree is a mobile application and web service that allows users to send and receive text messages, as well as make and receive VoIP phone calls, for free over the internet.
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex flex-col">
              <label className="text-lg font-semibold mb-2">Name:</label>
              <input
                type="text"
                placeholder="Enter Your Name..."
                className="w-full p-3 rounded bg-transparent text-white placeholder-white backdrop-blur-md border-2 border-white focus:outline-none"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-lg font-semibold mb-2">E-Mail:</label>
              <input
                type="email"
                placeholder="Enter Your Email..."
                className="w-full p-3 rounded bg-transparent text-white placeholder-white backdrop-blur-md border-2 border-white focus:outline-none"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-lg font-semibold mb-2">Message:</label>
              <textarea
                placeholder="Enter Your Message..."
                className="w-full p-3 rounded bg-transparent text-white placeholder-white backdrop-blur-md border-2 border-white focus:outline-none h-36"
              />
            </div>
            <div className="text-center mt-6">
              <button className="w-full p-3 rounded bg-transparent text-white border-2 border-white hover:bg-gray-800">SUBMIT</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Dark Yellow Section Between Background Image and Footer */}
    <div className="bg-yellow-800 w-full flex-grow opacity-80"></div>

    {/* Footer Section */}
    <footer className="bg-gray-900 text-white py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1 */}
          <div>
            <h3 className="text-xl font-semibold">Your Logo</h3>
            <ul className="mt-4 space-y-2">
              <li>Product</li>
              <li>Product Overview</li>
              <li>Omni-Channel Sourcing</li>
              <li>Compliance & Contracting</li>
            </ul>
          </div>
          {/* Column 2 */}
          <div>
            <h3 className="text-xl font-semibold">Payments & Data</h3>
            <ul className="mt-4 space-y-2">
              <li>Payments</li>
              <li>Data & Reporting</li>
              <li>Pricing</li>
            </ul>
          </div>
          {/* Column 3 */}
          <div>
            <h3 className="text-xl font-semibold">Store & Contact</h3>
            <ul className="mt-4 space-y-2">
              <li>Home</li>
              <li>Contact Us</li>
              <li>Log In</li>
              <li>User Login</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  </div>
);

export default ContactPage;

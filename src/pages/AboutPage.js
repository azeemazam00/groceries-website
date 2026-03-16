// src/pages/AboutPage.js
import React from 'react';
import leftBackgroundImage from '../assets/ab1.jpg'; // Update the path as needed
import rightBackgroundImage from '../assets/ab2.jfif'; // Update the path as needed
import pic1 from '../assets/ab3.jfif'; // Update the path as needed
import pic2 from '../assets/ab4.jfif'; // Update the path as needed
import pic3 from '../assets/ab5.jfif'; // Update the path as needed
import additionalPic from '../assets/ab6.jfif'; // Update the path as needed
import newPic from '../assets/ab7.jfif'; // New picture added, update path as needed
import pic4 from '../assets/ab8.jfif'; // Additional picture 1
import pic5 from '../assets/ab9.webp'; // Additional picture 2
import pic6 from '../assets/ab10.jfif'; // Additional picture 3
import newPic2 from '../assets/ab11.jfif'; // New picture added, update path as needed

const AboutPage = () => (
  <div className="relative">
    {/* Background images section */}
    <div className="relative w-full h-screen flex">
      <div
        className="absolute top-0 left-0 w-1/2 h-full bg-cover bg-center flex items-center justify-center text-white p-8"
        style={{ backgroundImage: `url(${leftBackgroundImage})` }}
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
        </div>
      </div>
      <div
        className="absolute top-0 right-0 w-1/2 h-full bg-cover bg-center"
        style={{ backgroundImage: `url(${rightBackgroundImage})` }}
      ></div>
    </div>

    {/* Section below background images */}
    <div className="relative mt-64 p-8 flex flex-col items-center">
      {/* Image Section */}
      <div className="flex flex-wrap justify-center space-x-4 mb-8">
        {/* First Image with Description and Button */}
        <div className="w-full sm:w-1/3 mb-8 flex-shrink-0">
          <img src={pic1} alt="Pic 1" className="w-full h-auto object-cover rounded-lg" />
          <div className="text-center mt-4">
            <h2 className="text-lg font-bold mb-2">Free text online</h2>
            <p className="text-sm mb-4">
              TextFree is a mobile application and web service that allows users to send and receive text messages, as well as make and receive VoIP phone calls, for free over the internet.
            </p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded">See More...</button>
          </div>
        </div>
        {/* Second Image with Description and Button */}
        <div className="w-full sm:w-1/3 mb-8 flex-shrink-0">
          <img src={pic2} alt="Pic 2" className="w-full h-auto object-cover rounded-lg" />
          <div className="text-center mt-4">
            <h2 className="text-lg font-bold mb-2">Free text online</h2>
            <p className="text-sm mb-4">
              TextFree is a mobile application and web service that allows users to send and receive text messages, as well as make and receive VoIP phone calls, for free over the internet.
            </p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded">See More...</button>
          </div>
        </div>
        {/* Third Image with Description and Button */}
        <div className="w-full sm:w-1/3 mb-8 flex-shrink-0">
          <img src={pic3} alt="Pic 3" className="w-full h-auto object-cover rounded-lg" />
          <div className="text-center mt-4">
            <h2 className="text-lg font-bold mb-2">Free text online</h2>
            <p className="text-sm mb-4">
              TextFree is a mobile application and web service that allows users to send and receive text messages, as well as make and receive VoIP phone calls, for free over the internet.
            </p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded">See More...</button>
          </div>
        </div>
      </div>

      {/* Additional Picture and Text Section (Picture on the Right) */}
      <div className="flex flex-col md:flex-row-reverse items-center mb-16">
        {/* Additional Picture */}
        <div className="md:w-1/2 mb-8 md:mb-0">
          <img src={additionalPic} alt="Additional Pic" className="w-full h-auto object-cover rounded-lg" />
        </div>
        
        {/* Additional Text */}
        <div className="md:w-1/2 text-center md:text-right md:pr-8">
          <h2 className="text-xl font-bold mb-2">Free text online</h2>
          <p className="text-base mb-4">
            TextFree is a mobile application and web service that allows users to send and receive text messages, as well as make and receive VoIP phone calls, for free over the internet.
          </p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">See More...</button>
        </div>
      </div>

      {/* New Section with Picture on the Left and Text on the Right */}
      <div className="flex flex-col md:flex-row items-center mb-16">
        {/* Picture Section on Left */}
        <div className="md:w-1/2 mb-8 md:mb-0">
          <img src={newPic} alt="New Pic" className="w-full h-auto object-cover rounded-lg" />
        </div>

        {/* Text Section on Right */}
        <div className="md:w-1/2 text-center md:text-left md:pl-8">
          <h2 className="text-xl font-bold mb-2">Free text online</h2>
          <p className="text-base mb-4">
            TextFree is a mobile application and web service that allows users to send and receive text messages, as well as make and receive VoIP phone calls, for free over the internet.
          </p>
          <p className="text-base mb-4">
            TextFree is a mobile application and web service that allows users to send and receive text messages, as well as make and receive VoIP phone calls, for free over the internet.
          </p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">See More...</button>
        </div>
      </div>

      {/* Centered 'About Service' Section */}
      <div className="text-center mb-16">
        <h2 className="text-2xl font-bold mb-4">About Service</h2>
        <p className="text-base mb-8">
          TextFree is a mobile application and web service that allows users to send and receive text messages, as well as make VoIP calls.
        </p>
      </div>

      {/* New 3 Pictures in a Row */}
      <div className="flex justify-center space-x-4 mb-16">
        <div className="w-full sm:w-1/3">
          <img src={pic4} alt="Additional Pic 1" className="w-full h-auto object-cover rounded-lg" />
        </div>
        <div className="w-full sm:w-1/3">
          <img src={pic5} alt="Additional Pic 2" className="w-full h-auto object-cover rounded-lg" />
        </div>
        <div className="w-full sm:w-1/3">
          <img src={pic6} alt="Additional Pic 3" className="w-full h-auto object-cover rounded-lg" />
        </div>
      </div>

      {/* New Section with Picture on the Left and Text on the Right */}
      <div className="flex flex-col md:flex-row items-center mb-16">
        {/* New Picture Section on Left */}
        <div className="md:w-1/2 mb-8 md:mb-0">
          <img src={newPic2} alt="New Pic 2" className="w-full h-auto object-cover rounded-lg" />
        </div>

        {/* Text Section on Right */}
        <div className="md:w-1/2 text-center md:text-left md:pl-8">
          <h2 className="text-xl font-bold mb-2">Free text online</h2>
          <p className="text-base mb-4">
            TextFree is a mobile application and web service that allows users to send and receive text messages, as well as make and receive VoIP phone calls, for free over the internet.
          </p>
          <p className="text-base mb-4">
            TextFree is a mobile application and web service that allows users to send and receive text messages, as well as make and receive VoIP phone calls, for free over the internet.
          </p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">See More...</button>
        </div>
      </div>
    </div>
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

export default AboutPage;

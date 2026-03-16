// src/pages/ProductPage.js
import React from 'react';
import products from '../data/products';
import mangoImage from '../assets/p1.jfif'; // Original mango image
import mangoImage2 from '../assets/p5.jpg'; // Second mango image
import mangoImage3 from '../assets/p3.jpg'; // Third mango image
import mangoImage4 from '../assets/p4.jfif'; // Fourth mango image
import mangoImage5 from '../assets/p6.jpg'; // Fifth mango image
import mangoImage6 from '../assets/p7.webp'; // Sixth mango image
import mangoImage7 from '../assets/p8.jfif'; // Seventh mango image
import mangoImage8 from '../assets/p9.jpg'; // Eighth mango image
import backgroundImage from '../assets/p10.jfif'; // New background image
import newImage1 from '../assets/p12.jfif'; // New image 1
import newImage2 from '../assets/p13.jpg'; // New image 2
import newImage3 from '../assets/p15.jfif'; // New image 3
import newImage4 from '../assets/p16.webp'; // New image 4
import extraImage1 from '../assets/p17.jpg'; // Extra new image 1
import extraImage2 from '../assets/p18.jfif'; // Extra new image 2
import extraImage3 from '../assets/p19.jfif'; // Extra new image 3
import extraImage4 from '../assets/p20.jfif'; // Extra new image 4
import bottomImageLeft from '../assets/p21.jfif'; // Bottom image left
import bottomImageRight from '../assets/p22.jfif'; // Bottom image right
import newBackgroundImage from '../assets/p23.jfif';
import bottomNewImage1 from '../assets/p24.jfif'; // Bottom new image 1
import bottomNewImage2 from '../assets/p25.jfif'; // Bottom new image 2
import bottomNewImage3 from '../assets/p26.jfif'; // Bottom new image 3
import bottomNewImage4 from '../assets/p27.jfif'; // Bottom new image 4
import newBottomImage1 from '../assets/p28.jfif'; // New bottom image 1
import newBottomImage2 from '../assets/p29.jfif'; // New bottom image 2
import newBottomImage3 from '../assets/p30.jpg'; // New bottom image 3
import newBottomImage4 from '../assets/p31.jpeg'; // New bottom image 4
import finalBackgroundImage from '../assets/p32.jpg'; // New background image at the bottom




const ProductPage = () => {
  const mangoImages = [mangoImage, mangoImage2, mangoImage3, mangoImage4];
  const moreMangoImages = [mangoImage5, mangoImage6, mangoImage7, mangoImage8];
  const newImages = [newImage1, newImage2, newImage3, newImage4];
  const extraImages = [extraImage1, extraImage2, extraImage3, extraImage4];

  const bottomNewImages = [bottomNewImage1, bottomNewImage2, bottomNewImage3, bottomNewImage4];
  const newBottomImages = [newBottomImage1, newBottomImage2, newBottomImage3, newBottomImage4];

  return (
    <div className="p-6 relative z-10">
      {/* Tasty and Fresh Mango Section */}
      <div className="flex flex-col lg:flex-row items-center bg-gray-100 p-6 mb-10 rounded-lg shadow-lg">
        <div className="lg:w-1/2 text-left">
          <h1 className="text-4xl font-bold mb-4">Tasty and Fresh Mango</h1>
          <h2 className="text-6xl font-bold text-yellow-500 mb-4">FRESH</h2>
          <p className="text-lg mb-6">
            Discover the best quality, fresh, and delicious mangoes picked directly from the farm. Experience the juicy and sweet flavors like never before.
          </p>
          <button className="bg-yellow-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-yellow-600 transition duration-300 ease-in-out">
            Buy Now
          </button>
        </div>
        <div className="lg:w-1/2 mt-6 lg:mt-0 lg:ml-10">
          <img src={mangoImage} alt="Fresh mango on the tree" className="w-full h-auto rounded-lg shadow-lg object-cover" />
        </div>
      </div>

      {/* Product Listing Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border p-4 rounded-lg shadow-md">
            <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover mb-4" />
            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
            <p className="text-gray-600 mb-2">{product.description}</p>
            <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
          </div>
        ))}
      </div>

      {/* Mango Images and Text Section (First Set) */}
      <div className="mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mangoImages.map((image, index) => (
            <div key={index} className="border p-4 rounded-lg shadow-md">
              <img
                src={image}
                alt={`Variety ${index + 1} mango`}
                className="w-full h-48 object-cover mb-4 rounded-lg"
              />
              <p className="text-gray-700 text-lg mb-2">A mango is an edible stone fruit.</p>
              <h2 className="text-2xl font-bold text-yellow-500 mb-4">Fresh</h2>
              <button className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300 ease-in-out">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Mango Images and Text Section (Second Set) */}
      <div className="mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {moreMangoImages.map((image, index) => (
            <div key={index} className="border p-4 rounded-lg shadow-md">
              <img
                src={image}
                alt={`Variety ${index + 5} mango`}
                className="w-full h-48 object-cover mb-4 rounded-lg"
              />
              <p className="text-gray-700 text-lg mb-2">A mango is an edible stone fruit.</p>
              <h2 className="text-2xl font-bold text-yellow-500 mb-4">Fresh</h2>
              <button className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300 ease-in-out">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Background Image Section */}
      <div className="relative mt-24">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})`, height: '400px', zIndex: -1 }}
        />
        <div className="relative z-10 flex items-center justify-center h-full w-full">
          <div className="bg-white bg-opacity-75 p-6 rounded-lg text-center">
            <h1 className="text-3xl font-bold mb-4">Tasty and Fresh</h1>
            <p className="text-lg">
              A mango is an edible stone fruit produced by the tropical tree Mangifera indica.
            </p>
          </div>
        </div>
      </div>

      {/* New Images Section */}
      <div className="mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newImages.map((image, index) => (
            <div key={index} className="border p-4 rounded-lg shadow-md">
              <img
                src={image}
                alt={`New product ${index + 1}`}
                className="w-full h-48 object-cover mb-4 rounded-lg"
              />
              <p className="text-gray-700 text-lg mb-2">A mango is an edible stone fruit.</p>
              <h2 className="text-2xl font-bold text-yellow-500 mb-4">FRESH</h2>
              <button className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300 ease-in-out">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Extra New Images Section */}
      <div className="mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {extraImages.map((image, index) => (
            <div key={index} className="border p-4 rounded-lg shadow-md">
              <img
                src={image}
                alt={`Extra new product ${index + 1}`}
                className="w-full h-48 object-cover mb-4 rounded-lg"
              />
              <p className="text-gray-700 text-lg mb-2">A mango is an edible stone fruit.</p>
              <h2 className="text-2xl font-bold text-yellow-500 mb-4">FRESH</h2>
              <button className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300 ease-in-out">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Images Section */}
      <div className="mt-12 flex justify-between">
        <div className="w-1/2 pr-2">
          <img
            src={bottomImageLeft}
            alt="Left side visual"
            className="w-full h-auto rounded-lg shadow-lg"
          />
          <p className="text-gray-700 text-lg mb-2">A mango is an edible stone fruit.</p>
              <h2 className="text-2xl font-bold text-yellow-500 mb-4">FRESH</h2>
              <button className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300 ease-in-out">
                Add to Cart
              </button>
        </div>
        <div className="w-1/2 pl-2">
          <img
            src={bottomImageRight}
            alt="Right side visual"
            className="w-full h-auto rounded-lg shadow-lg"
          />
          <p className="text-gray-700 text-lg mb-2">A mango is an edible stone fruit.</p>
              <h2 className="text-2xl font-bold text-yellow-500 mb-4">FRESH</h2>
              <button className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300 ease-in-out">
                Add to Cart
              </button>
        </div>
      </div>
      <div className="p-6 relative z-10">
      {/* Existing sections... */}

      {/* New Background Image Section */}
      <div className="relative mt-24">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${newBackgroundImage})`, height: '400px', zIndex: -1 }}
        />
        <div className="relative z-10 flex items-center justify-center h-full w-full">
          <div className="p-6 rounded-lg text-center bg-white bg-opacity-80">
            <h1 className="text-3xl font-bold mb-4">Tasty and <span className="text-yellow-500">Fresh</span></h1>
            <p className="text-lg">
              A mango is an edible stone fruit produced by the tropical tree Mangifera indica.
            </p>
          </div>
        </div>
      </div>
    </div>
   {/* Bottom New Images Section */}
<div className="mt-64"> {/* Increased margin-top for a much larger gap */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {bottomNewImages.map((image, index) => (
      <div key={index} className="border p-4 rounded-lg shadow-md">
        <img
          src={image}
          alt={`Bottom new product ${index + 1}`}
          className="w-full h-48 object-cover mb-4 rounded-lg"
        />
        <p className="text-gray-700 text-lg mb-2">A mango is an edible stone fruit.</p>
        <h2 className="text-2xl font-bold text-yellow-500 mb-4">FRESH</h2>
        <button className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300 ease-in-out">
          Add to Cart
        </button>
      </div>
    ))}
  </div>
  
     </div>
     {/* New Bottom Images Section */}
     <div className="mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newBottomImages.map((image, index) => (
            <div key={index} className="border p-4 rounded-lg shadow-md">
              <img
                src={image}
                alt={`New bottom product ${index + 1}`}
                className="w-full h-48 object-cover mb-4 rounded-lg"
              />
              <p className="text-gray-700 text-lg mb-2">A mango is an edible stone fruit.</p>
              <h2 className="text-2xl font-bold text-yellow-500 mb-4">FRESH</h2>
              <button className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300 ease-in-out">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

              {/* New Bottom Images Section */}
      <div className="relative mt-12 flex-grow">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${finalBackgroundImage})`, height: '400px', zIndex: -1 }}
        />
        <div className="relative z-10 flex items-center justify-center h-full w-full">
          <div className="bg-white bg-opacity-75 p-6 rounded-lg text-center">
            <h1 className="text-3xl font-bold mb-4">Tasty and Fresh Mangoes</h1>
            <p className="text-lg">
              Explore our variety of fresh mangoes. Perfect for your next meal or snack!
            </p>
          </div>
        </div>
      </div>

      <div className="h-48"></div> 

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
};

export default ProductPage;

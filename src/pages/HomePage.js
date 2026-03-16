import React from 'react';
import BackgroundImage from '../assets/1.jfif';
import AdditionalImage from '../assets/121.jfif';
import ProductImage1 from '../assets/31.jfif';
import ProductImage2 from '../assets/2.jfif';
import ProductImage3 from '../assets/4.jfif';
import ProductImage4 from '../assets/5.jfif';
import VegetableImage1 from '../assets/6.jpeg';
import VegetableImage2 from '../assets/7.jpg';
import VegetableImage3 from '../assets/8.jfif';
import VegetableImage4 from '../assets/9.jpg';
import CocaColaImage from '../assets/14.jpg';
import SoftDrinkImage1 from '../assets/16.jfif';
import SoftDrinkImage2 from '../assets/17.jfif';
import SoftDrinkImage3 from '../assets/18.jfif';
import SoftDrinkImage4 from '../assets/19.jfif';
import FivePicImage1 from '../assets/25.jfif';
import FivePicImage2 from '../assets/26.jfif';
import FivePicImage3 from '../assets/24.jfif';
import FivePicImage4 from '../assets/23.jfif';
import FivePicImage5 from '../assets/30.jfif';
import FruitImage1 from '../assets/29.jfif'; // Add path to fruit images
import FruitImage2 from '../assets/32.jfif';
import FruitImage3 from '../assets/33.jfif';
import FruitImage4 from '../assets/31.jpg';
import NewBackgroundImage from '../assets/28.jfif'; 

import GradientImage1 from '../assets/41.jfif';
import GradientImage2 from '../assets/42.jpg';
import GradientImage3 from '../assets/43.jfif';
import GradientImage4 from '../assets/44.jfif';

import NewImage1 from '../assets/45.jfif'; // New Image Imports
import NewImage2 from '../assets/46.jfif';
import NewImage3 from '../assets/47.jfif';
import NewImage4 from '../assets/48.jfif';
import NewImage5 from '../assets/50.jfif';
import NewImage6 from '../assets/51.jfif';
import NewImage7 from '../assets/52.jfif';
import NewImage8 from '../assets/53.jfif';



const products = [
  {
    image: ProductImage1,
    title: 'Full Cream Milk',
    description: 'Rich and creamy full cream milk.',
    price: '1500ml'
  },
  {
    image: ProductImage2,
    title: 'Dog Feed',
    description: 'High-quality feed for your dog.',
  },
  {
    image: ProductImage3,
    title: 'Jar',
    description: 'Durable glass jar for storage.',
  },
  {
    image: ProductImage4,
    title: 'Derm Stick Jam',
    description: 'Delicious jam for all occasions.',
  }
];

const vegetables = [
  VegetableImage1,
  VegetableImage2,
  VegetableImage3,
  VegetableImage4
];

const softDrinks = [
  SoftDrinkImage1,
  SoftDrinkImage2,
  SoftDrinkImage3,
  SoftDrinkImage4
];

const fruits = [
  FruitImage1,
  FruitImage2,
  FruitImage3,
  FruitImage4
];

const HomePage = () => (
  <div className="min-h-screen bg-green-200">
    {/* Main Content Area with Background Image */}
    <div
      className="relative bg-cover bg-center"
      style={{ backgroundImage: `url(${BackgroundImage})`, height: '90vh' }}
    >
      {/* Additional image centered */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={AdditionalImage}
          alt="Decorative additional content"
          className="w-3/5 h-auto object-cover rounded-lg shadow-lg"
          style={{ maxWidth: '80%', maxHeight: '70vh' }}
        />
      </div>
      {/* Overlay with text and button */}
      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-bold text-white mb-4 text-center">
          MILLIONS OF HAPPY
        </h1>
        <p className="text-lg text-white mb-4 text-center">
          Send unlimited free texts and make WiFi calls<br />
          from a free phone number. Download<br />
          the free app or sign up online to<br />
          pick your free phone number.
        </p>
        <button
          className="bg-yellow-500 text-black px-8 py-4 rounded-lg border-2 border-yellow-600 hover:bg-yellow-600 hover:border-yellow-700 transition duration-300 ease-in-out"
        >
          Start Now
        </button>
      </div>
    </div>

    {/* Clearfix to ensure no overlap */}
    <div className="clear-both"></div>

    {/* Top Seller Section */}
    <section className="py-16 bg-green-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Top Sellers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div key={index} className="relative bg-white p-4 rounded-lg shadow-lg">
              <img
                src={product.image}
                alt={product.title} // Direct description of the product
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
              <p className="text-sm text-gray-700 mb-4">{product.description}</p>
              {product.price && <p className="text-lg font-bold mb-4">{product.price}</p>}
              <button
                className="bg-yellow-500 text-black px-4 py-2 rounded-lg border-2 border-yellow-600 hover:bg-yellow-600 hover:border-yellow-700 transition duration-300 ease-in-out"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Vegetables Section */}
    <section className="py-16 bg-green-200">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-8">Vegetables</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {vegetables.map((image, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-lg">
              <img
                src={image}
                alt={`Vegetable ${index + 1}`} // Direct description
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <p className="text-lg font-semibold mb-2">Vegetable {index + 1}</p>
              <button
                className="bg-yellow-500 text-black px-4 py-2 rounded-lg border-2 border-yellow-600 hover:bg-yellow-600 hover:border-yellow-700 transition duration-300 ease-in-out"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Coca Cola Section */}
    <section className="py-16 bg-yellow-800">
      <div className="container mx-auto px-4 flex items-center">
        <div className="w-1/2 pr-8">
          <img
            src={CocaColaImage}
            alt="Coca Cola drink" // Direct description
            className="w-3/4 h-auto object-cover rounded-lg"
          />
        </div>
        <div className="w-1/2">
          <h2 className="text-3xl font-bold mb-4 text-white">Coca Cola</h2>
          <p className="text-lg mb-4 text-white">
            1 Liter<br />
            Enjoy a refreshing Coca Cola.
          </p>
          <button
            className="bg-yellow-500 text-black px-4 py-2 rounded-lg border-2 border-yellow-600 hover:bg-yellow-600 hover:border-yellow-700 transition duration-300 ease-in-out"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>

    {/* Soft Drink Section */}
    <section className="py-16 bg-yellow-800">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-8 text-white">Soft Drinks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {softDrinks.map((image, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-lg">
              <img
                src={image}
                alt={`Soft Drink ${index + 1}`} // Direct description
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <p className="text-lg font-semibold mb-2">Soft Drink {index + 1}</p>
              <button
                className="bg-yellow-500 text-black px-4 py-2 rounded-lg border-2 border-yellow-600 hover:bg-yellow-600 hover:border-yellow-700 transition duration-300 ease-in-out"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Five Pictures Section */}
    <section className="py-16 bg-yellow-800">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-8">Our Collection</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
          {[FivePicImage1, FivePicImage2, FivePicImage3, FivePicImage4, FivePicImage5].map((image, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-lg">
              <img
                src={image}
                alt={`Item ${index + 1}`} // Direct description
                className="w-full h-32 object-cover rounded-lg"
              />
              <p className="text-lg font-semibold mt-2">Item {index + 1}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Fruits Section */}
    <section className="py-16 bg-yellow-800">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-8">Fresh Fruits</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {fruits.map((image, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-lg">
              <img
                src={image}
                alt={`Fruit ${index + 1}`} // Direct description
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <p className="text-lg font-semibold">Fruit {index + 1}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section
  className="relative bg-cover bg-center"
  style={{ backgroundImage: `url(${NewBackgroundImage})`, height: '60vh' }}
>
  <div className="absolute inset-0 flex items-center justify-center p-12">
    <div className="bg-white bg-opacity-80 p-8 rounded-lg shadow-lg max-w-lg">
      <h2 className="text-3xl font-bold mb-4 text-center">Top Seller</h2>
      <p className="text-lg text-center">
        
        “On a recent test run of all three services, Text Free was the fastest, most reliable and easiest to use."
      </p>
    </div>
  </div>
</section>
{/* New Gradient Section */}
<section className="py-16 bg-yellow-800">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-3xl font-bold mb-8">Gradient Pictures</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <img
          src={GradientImage1}
          alt="Gradient visual 1"
          className="w-full h-auto object-cover rounded-lg"
        />
      </div>
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <img
          src={GradientImage2}
          alt="Gradient visual 2"
          className="w-full h-auto object-cover rounded-lg"
        />
      </div>
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <img
          src={GradientImage3}
          alt="Gradient visual 3"
          className="w-full h-auto object-cover rounded-lg"
        />
      </div>
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <img
          src={GradientImage4}
          alt="Gradient visual 4"
          className="w-full h-auto object-cover rounded-lg"
        />
      </div>
    </div>
  </div>
</section>
<section className="py-16 bg-yellow-800">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-3xl font-bold mb-8">Our Collection</h2>
    <div className="grid grid-cols-4 gap-4 relative">
      {[NewImage1, NewImage2, NewImage3, NewImage4, NewImage5, NewImage6, NewImage7, NewImage8].map((image, index) => (
        <div
          key={index}
          className="relative"
          style={{
            transform: `translate(${(index % 4) * 10}px, ${(index % 4) * 10}px)`, // Adjust overlap
          }}
        >
          <img
            src={image}
            alt={`Gallery item ${index + 1}`}
            className="w-full h-auto object-cover rounded-lg"
          />
        </div>
      ))}
    </div>
  </div>
</section>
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

export default HomePage;

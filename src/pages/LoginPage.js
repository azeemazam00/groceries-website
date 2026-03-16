import React from 'react';
import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';

// Import images
import GmailLogo from '../assets/gmail.jpeg'; // Adjust the path as needed
import FacebookLogo from '../assets/fb.jpeg'; // Adjust the path as needed
import WelcomeImage from '../assets/3.jfif'; // Add an appropriate image path

const LoginPage = () => {
  const navigate = useNavigate();

  // Validation schema with Yup
  const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email address').required('Email is required'),
    password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  });

  // Handle form submission
  const handleSubmit = (values) => {
    console.log('Login successful:', values);
    navigate('/home');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Main content (Login Form and Image Section) */}
      <div className="flex flex-grow bg-gray-100">
        {/* Left Side: Login Form */}
        <div className="w-1/2 flex items-center justify-center p-8">
          <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            {/* Section above login */}
            <h2 className="text-2xl font-bold mb-4">User Login</h2>
            <p className="mb-6 text-gray-600">Please log in to your account to continue.</p>

            <Formik
              initialValues={{ email: '', password: '' }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              <Form>
                <div className="mb-4">
                  <label htmlFor="email" className="block text-lg font-semibold">Email</label>
                  <Field
                    type="email"
                    id="email"
                    name="email"
                    className="w-full border p-2 rounded"
                  />
                  <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="block text-lg font-semibold">Password</label>
                  <Field
                    type="password"
                    id="password"
                    name="password"
                    className="w-full border p-2 rounded"
                  />
                  <ErrorMessage name="password" component="div" className="text-red-500 text-sm" />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                >
                  Login
                </button>
              </Form>
            </Formik>

            <div className="mt-4 text-center">
              <p>
                Don't have an account?{" "}
                <button
                  onClick={() => console.log('Sign up clicked')}
                  className="text-blue-500 hover:underline"
                >
                  Sign up here
                </button>
              </p>
              <p>
                <button
                  onClick={() => navigate('/home')}
                  className="text-blue-500 hover:underline mt-2"
                >
                  Continue without Login
                </button>
              </p>
              <p>
                <button
                  onClick={() => console.log('Forgot password clicked')}
                  className="text-blue-500 hover:underline mt-2"
                >
                  Forgot Password?
                </button>
              </p>
            </div>

            {/* Gmail and Facebook login options */}
            <div className="flex justify-center mt-6">
              <button
                onClick={() => console.log('Login with Gmail')}
                className="flex items-center space-x-2 bg-red-500 text-white p-2 rounded hover:bg-red-600 mr-4"
              >
                <img src={GmailLogo} alt="Gmail Logo" className="w-6 h-6" />
                <span>Login with Gmail</span>
              </button>
              <button
                onClick={() => console.log('Login with Facebook')}
                className="flex items-center space-x-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
              >
                <img src={FacebookLogo} alt="Facebook Logo" className="w-6 h-6" />
                <span>Login with Facebook</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Image with Text */}
        <div className="w-1/2 relative">
          <img
            src={WelcomeImage}
            alt="Welcome"
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <h2 className="text-white text-4xl font-bold">Welcome to the website</h2>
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
};

export default LoginPage;

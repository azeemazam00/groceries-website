// src/components/Navbar.js
import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const [scrollingDown, setScrollingDown] = useState(false);
  const [lastScrollTop, setLastScrollTop] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setScrollingDown(scrollTop > lastScrollTop);
      setLastScrollTop(scrollTop <= 0 ? 0 : scrollTop);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollTop]);

  return (
    <nav
      className={`w-full bg-transparent shadow-md fixed top-0 left-0 z-50 transition-transform duration-300 ease-in-out ${
        scrollingDown ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-7xl">
        {/* Logo text on the left */}
        <div className="text-lg font-bold text-black dark:text-white flex-shrink-0">
          <NavLink to="/">Your Logo</NavLink>
        </div>

        {/* Search Bar and Home link container */}
        <div className="flex items-center flex-grow justify-center relative space-x-4">
          {/* Search Bar */}
          <div className="flex items-center border border-gray-400 rounded-lg overflow-hidden bg-white dark:bg-gray-800">
            <input
              type="text"
              placeholder="Search...."
              className="px-4 py-2 rounded-l-lg border-none bg-transparent text-black dark:text-white placeholder-gray-500 focus:outline-none w-64" // Adjust width as needed
            />
            <button className="bg-blue-500 text-white px-4 py-2 rounded-r-lg border-none hover:bg-blue-600 focus:outline-none">
              Search
            </button>
          </div>

          {/* Navigation links on the right */}
          <ul className="flex space-x-6 flex-shrink-0">
            <li>
              <NavLink
                to="/home"
                className={({ isActive }) =>
                  isActive ? 'text-yellow-500 text-lg font-bold' : 'text-lg font-bold text-black dark:text-white hover:text-yellow-500'
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  isActive ? 'text-yellow-500 text-lg font-bold' : 'text-lg font-bold text-black dark:text-white hover:text-yellow-500'
                }
              >
                Products
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? 'text-yellow-500 text-lg font-bold' : 'text-lg font-bold text-black dark:text-white hover:text-yellow-500'
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? 'text-yellow-500 text-lg font-bold' : 'text-lg font-bold text-black dark:text-white hover:text-yellow-500'
                }
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

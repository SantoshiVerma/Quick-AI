
 import React from 'react';

import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-12 px-6 sm:px-12 lg:px-20 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Left: Brand Info */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img className='h-9' src={assets.logo} alt="logo"/>
            
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
        Experience the power of AI with QuickAi.<br/> Transform your content creation with our suite of premium AI tools.Write articles,generate images, and enhance your workflow.
          </p>
        </div>

        {/* Middle: Company Links */}
        <div>
          <h4 className="text-gray-800 font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><a href="#">Home</a></li>
            <li><a href="#">About us</a></li>
            <li><a href="#">Contact us</a></li>
            <li><a href="#">Privacy policy</a></li>
          </ul>
        </div>

        {/* Right: Newsletter */}
        <div>
          <h4 className="text-gray-800 font-semibold mb-4">Subscribe to our newsletter</h4>
          <p className="text-gray-600 text-sm mb-4">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <form className="flex flex-col sm:flex-row items-center gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 w-full sm:w-auto flex-1 border border-gray-300 rounded-md text-sm"
            />
            <button
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded-md text-sm hover:bg-primary transition cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <p className='pt-4 text-center text-xs  md:text-sm pb-5'>Copyright 2024 @ QuickAi All Right reserved</p>
    </footer>
  );
};

export default Footer;



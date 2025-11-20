import React, { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const navItems = ["Features", "Pricing", "Blog", "Free Tools"];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-[95%] bg-white mx-auto rounded-4xl relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center lg:justify-between">
        {/* Logo */}
        <img src="/logo.png" alt="PostSyncer Logo" className="flex-shrink-0" />
        <nav className="hidden lg:flex items-center space-x-6 mx-auto">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[#667085] hover:text-post-purple transition duration-200 font-medium text-[14px]"
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center space-x-4">
          <button className="flex items-center text-[#160041] bg-[#F8F7F9] rounded-full py-2 px-4 hover:bg-gray-100 transition duration-200 font-Geist-Mono">
            Join with Google
            <img
              src="/icons/google-icon.png"
              alt="Google"
              className="ml-3 h-8 w-8 bg-white rounded-full p-2"
            />
          </button>

          <button className="flex items-center bg-[#6E43FC] text-white rounded-full py-2 px-6 shadow-lg hover:bg-post-purple/90 transition duration-200 hover-border hover:border-white hover:text-[#6E43FC] hover:bg-white hover:cursor-pointer">
            Start For Free
            <ArrowRight className="ml-2 w-8 h-8 bg-white p-2 rounded-full text-[#6E43FC] hover:bg-[#6E43FC] hover:text-white" />
          </button>
        </div>
        <div className="lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 flex items-center justify-center "
          >
            {!isOpen && <Menu className="w-6 h-6" />}
            {isOpen && <X className="w-6 h-6" />}
          </button>
        </div>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-40 lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex flex-col space-y-4 h-full justify-between">
          {/* Close Button */}
          <div className="flex justify-end">
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="py-2 text-[#667085] hover:text-post-purple border-b text-[14px]"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Mobile Buttons */}
          <div className="flex flex-col space-y-4">
            <button className="flex justify-center items-center w-full text-gray-700 border border-gray-300 rounded-lg py-3">
              Join with Google
              <img
                src="/icons/google-icon.png"
                alt="Google"
                className="ml-3 h-5 w-5"
              />
            </button>

            <button className="flex justify-center items-center w-full bg-post-purple text-white rounded-lg py-3 shadow-lg">
              Start For Free
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

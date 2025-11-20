import React from "react";
import { ArrowRight } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section className="text-center pb-20 md:pt-32 bg-dotted-pattern">
      <div className="max-w-4xl mx-auto px-4">
        {/* Main Headline */}
        <h1 className="text-6xl md:text-[72px] font-extrabold leading-tight tracking-tight mb-8 font-EB-Garamond">
          <span className="italic font-EB-Garamond">Create More.</span>
          <br />
          Stress Less.
        </h1>
        <p className="text-lg md:text-[18px] text-[#46468A] mb-12 max-w-lg mx-auto font-Geist-Mono">
          PostSyncer helps you manage all your social accounts, schedule
          content, and create AI videos in minutes.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-10">
          <button className="flex items-center bg-white text-[#160041] rounded-full py-2 px-4 hover:bg-gray-100 hover:cursor-pointer transition duration-200 font-Geist-Mono">
            Join with Google
            <img
              src="/icons/google-icon.png"
              alt="Google"
              className="ml-3 h-8 w-8 bg-[#F8F7F9] rounded-full p-2"
            />
          </button>

          {/* Get Started For Free */}
          <button className="flex items-center bg-[#6E43FC] text-white rounded-full py-2 px-6 shadow-lg hover:bg-post-purple/90 transition duration-200 hover-border hover:border-white hover:text-[#6E43FC] hover:bg-white hover:cursor-pointer">
            Get Started For Free
            <ArrowRight className="ml-2 w-8 h-8 bg-white p-2 rounded-full text-[#6E43FC] hover:bg-[#6E43FC] hover:text-white" />
          </button>
        </div>
        <div className="flex flex-row items-center mt-16 justify-center gap-2">
          <div className="flex -space-x-2 overflow-hidden">
            <img src="/people.png" />
          </div>
          <div className="flex items-start flex-col">
            <span className="text-yellow-500 text-2xl mr-2">★★★★★</span>
            <span className="text-[12px] text-[#46468A] text-left">
              Loved by 1500+ creators
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

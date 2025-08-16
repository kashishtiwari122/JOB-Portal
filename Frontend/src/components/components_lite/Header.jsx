import React, { useState } from "react";
import { Button } from "../ui/button";
import { Search } from "lucide-react";
import { PiBuildingOfficeBold } from "react-icons/pi";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchjobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };
  return (
    <section className="hero-gradient relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-green-600/10"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-48 translate-x-48"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-32 -translate-x-32"></div>
      
      <div className="page-container relative">
        <div className="section-padding text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white mb-8 border border-white/20">
            <span className="text-yellow-300">
              <PiBuildingOfficeBold className="w-5 h-5" />
            </span>
            <span className="font-medium">No.1 Job Hunt Website</span>
          </div>

          {/* Main Heading */}
          <div className="max-w-4xl mx-auto mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              Find Your Next
              <br />
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Dream Career
              </span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Discover thousands of job opportunities from top companies. 
              Start your journey towards a fulfilling career today.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="bg-white rounded-2xl p-2 shadow-2xl border border-white/20">
              <div className="flex items-center space-x-2">
                <div className="flex-1 flex items-center space-x-3 px-4">
                  <Search className="h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for jobs, companies, or skills..."
                    className="w-full py-3 text-gray-700 placeholder-gray-400 bg-transparent border-none outline-none text-lg"
                  />
                </div>
                <Button 
                  onClick={searchjobHandler} 
                  className="btn-primary h-12 px-8 rounded-xl font-semibold"
                >
                  Search Jobs
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">10K+</div>
              <div className="text-white/70">Active Jobs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">5K+</div>
              <div className="text-white/70">Companies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">50K+</div>
              <div className="text-white/70">Job Seekers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;

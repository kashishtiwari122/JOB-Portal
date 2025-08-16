import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Job1 from "./Job1";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { Search, Filter, MapPin, Briefcase, Clock, ArrowUpDown } from "lucide-react";

const Browse = () => {
  useGetAllJobs();
  const { allJobs } = useSelector((store) => store.job);
  const { searchedQuery } = useSelector((store) => store.job);
  const dispatch = useDispatch();
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    jobType: "",
    experience: ""
  });

  useEffect(() => {
    // Filter jobs based on search query and filters
    let filtered = allJobs || [];
    
    if (searchedQuery) {
      filtered = filtered.filter(job => 
        job?.title?.toLowerCase().includes(searchedQuery.toLowerCase()) ||
        job?.company?.name?.toLowerCase().includes(searchedQuery.toLowerCase())
      );
    }

    if (filters.location) {
      filtered = filtered.filter(job => 
        job?.location?.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.jobType) {
      filtered = filtered.filter(job => job?.jobType === filters.jobType);
    }

    setFilteredJobs(filtered);
  }, [allJobs, searchedQuery, filters]);

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, []);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="page-container py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {searchedQuery ? `Search Results for "${searchedQuery}"` : "Browse All Jobs"}
              </h1>
              <p className="text-gray-600">
                {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'} found
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{filteredJobs.length}</div>
                <div className="text-xs text-gray-500">Total Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {new Set(filteredJobs.map(job => job?.company?.name)).size}
                </div>
                <div className="text-xs text-gray-500">Companies</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="page-container py-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filters:</span>
            </div>
            
            {/* Location Filter */}
            <select 
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
            >
              <option value="">All Locations</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi">Delhi</option>
              <option value="Pune">Pune</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Chennai">Chennai</option>
            </select>

            {/* Job Type Filter */}
            <select 
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={filters.jobType}
              onChange={(e) => handleFilterChange('jobType', e.target.value)}
            >
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>

            {/* Clear Filters */}
            {(filters.location || filters.jobType) && (
              <button 
                onClick={() => setFilters({ location: "", jobType: "", experience: "" })}
                className="px-3 py-2 text-sm text-blue-600 hover:text-blue-800 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="page-container section-padding">
        {filteredJobs.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Briefcase className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Jobs Found</h3>
            <p className="text-gray-500 mb-4">
              {searchedQuery 
                ? `No jobs match your search for "${searchedQuery}"`
                : "Try adjusting your filters or search criteria"
              }
            </p>
            <button 
              onClick={() => {
                dispatch(setSearchedQuery(""));
                setFilters({ location: "", jobType: "", experience: "" });
              }}
              className="btn-primary"
            >
              View All Jobs
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredJobs.map((job) => (
              <Job1 key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Browse;

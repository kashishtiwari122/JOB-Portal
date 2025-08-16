import React from "react";
import JobCards from "./JobCards";
import { useSelector } from "react-redux";
import { TrendingUp, Briefcase } from "lucide-react";

const LatestJobs = () => {
  const allJobs = useSelector((state) => state.jobs?.allJobs || []);

  return (
    <section className="section-padding bg-gray-50">
      <div className="page-container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
            <TrendingUp className="w-4 h-4" />
            <span>Trending Now</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Latest & Top
            <span className="text-blue-600 ml-2">Job Openings</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the most recent opportunities from leading companies. 
            Find your perfect match and take the next step in your career.
          </p>
        </div>

        {/* Job Cards Grid */}
        {allJobs.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Briefcase className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Jobs Available</h3>
            <p className="text-gray-500">Check back later for new opportunities!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {allJobs
              .slice(0, 6)
              .map((job) =>
                job?._id ? (
                  <JobCards key={job._id} job={job} />
                ) : (
                  <div key={Math.random()} className="job-card">
                    <span className="text-red-500">Invalid Job Data</span>
                  </div>
                )
              )}
          </div>
        )}

        {/* View More Button */}
        {allJobs.length > 6 && (
          <div className="text-center mt-12">
            <button className="btn-primary">
              View All Jobs ({allJobs.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default LatestJobs;

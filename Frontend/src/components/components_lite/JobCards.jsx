import React from "react";
import { Badge } from "../ui/badge";
import { useNavigate } from "react-router-dom";
import { MapPin, Clock, Users, DollarSign, Building2 } from "lucide-react";

const JobCards = ({ job }) => {
  console.log(job);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/description/${job._id}`);
  };

  return (
    <div 
      onClick={handleClick}
      className="job-card group cursor-pointer p-6 space-y-4 hover:scale-[1.02] transform transition-all duration-200"
    >
      {/* Company Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <Building2 className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="font-semibold text-gray-900 text-lg">{job.name}</h1>
            <div className="flex items-center space-x-1 text-gray-500">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">India</span>
            </div>
          </div>
        </div>
        <div className="job-badge-primary">
          <Users className="w-3 h-3" />
          <span>{job.position} Positions</span>
        </div>
      </div>

      {/* Job Details */}
      <div className="space-y-3">
        <h2 className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors">
          {job.title}
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
          {job.description}
        </p>
      </div>

      {/* Job Tags */}
      <div className="flex flex-wrap gap-2">
        <div className="job-badge-success">
          <DollarSign className="w-3 h-3" />
          <span>{job.salary} LPA</span>
        </div>
        <div className="job-badge-primary">
          <MapPin className="w-3 h-3" />
          <span>{job.location}</span>
        </div>
        <div className="job-badge-warning">
          <Clock className="w-3 h-3" />
          <span>{job.jobType}</span>
        </div>
      </div>

      {/* Action Hint */}
      <div className="pt-2 border-t border-gray-100">
        <span className="text-xs text-gray-400 group-hover:text-blue-500 transition-colors">
          Click to view details →
        </span>
      </div>
    </div>
  );
};

export default JobCards;

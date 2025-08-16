import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { 
  Bookmark, 
  BookmarkCheck, 
  MapPin, 
  Clock, 
  Users, 
  DollarSign, 
  Building2,
  Calendar,
  Eye
} from "lucide-react";

const Job1 = ({ job }) => {
  const navigate = useNavigate();
  const [isBookmarked, setIsBookmarked] = useState(false);

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
  };

  const handleBookmark = (e) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  const handleViewJob = () => {
    navigate(`/description/${job?._id}`);
  };

  const daysAgo = daysAgoFunction(job?.createdAt);

  return (
    <div className="job-card group cursor-pointer space-y-4 hover:scale-[1.02] transform transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-500">
            {daysAgo === 0 ? "Posted today" : `Posted ${daysAgo} days ago`}
          </span>
        </div>
        <button
          onClick={handleBookmark}
          className={`p-2 rounded-full transition-colors ${
            isBookmarked 
              ? 'bg-blue-100 text-blue-600 hover:bg-blue-200' 
              : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600'
          }`}
        >
          {isBookmarked ? (
            <BookmarkCheck className="w-4 h-4" />
          ) : (
            <Bookmark className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Company Info */}
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center overflow-hidden">
          {job?.company?.logo ? (
            <Avatar className="w-full h-full">
              <AvatarImage src={job?.company?.logo} alt={job?.company?.name} />
            </Avatar>
          ) : (
            <Building2 className="w-6 h-6 text-blue-600" />
          )}
        </div>
        <div>
          <h2 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
            {job?.company?.name}
          </h2>
          <div className="flex items-center space-x-1 text-gray-500">
            <MapPin className="w-3 h-3" />
            <span className="text-sm">India</span>
          </div>
        </div>
      </div>

      {/* Job Details */}
      <div className="space-y-3">
        <h1 className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
          {job?.title}
        </h1>
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
          {job?.description}
        </p>
      </div>

      {/* Job Tags */}
      <div className="flex flex-wrap gap-2">
        <div className="job-badge-primary">
          <Users className="w-3 h-3" />
          <span>{job?.position} Positions</span>
        </div>
        <div className="job-badge-success">
          <DollarSign className="w-3 h-3" />
          <span>{job?.salary} LPA</span>
        </div>
        <div className="job-badge-warning">
          <Clock className="w-3 h-3" />
          <span>{job?.jobType}</span>
        </div>
        <div className="job-badge-primary">
          <MapPin className="w-3 h-3" />
          <span>{job?.location}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <button
          onClick={handleViewJob}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
        >
          <Eye className="w-4 h-4" />
          <span className="font-medium">View Details</span>
        </button>
        
        <div className="flex items-center space-x-2">
          <Button 
            onClick={handleViewJob}
            className="btn-primary"
          >
            Apply Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Job1;

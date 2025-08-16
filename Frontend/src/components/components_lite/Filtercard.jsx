import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { Filter, MapPin, Code, Clock, DollarSign, X } from "lucide-react";

const filterData = [
  {
    filterType: "Location",
    icon: MapPin,
    array: [
      "Delhi",
      "Mumbai", 
      "Kolhapur",
      "Pune",
      "Bangalore",
      "Hyderabad",
      "Chennai",
      "Remote",
    ],
  },
  {
    filterType: "Technology",
    icon: Code,
    array: [
      "Mern",
      "React",
      "Data Scientist",
      "Fullstack",
      "Node",
      "Python",
      "Java",
      "Frontend",
      "Backend",
      "Mobile",
      "Desktop",
    ],
  },
  {
    filterType: "Experience",
    icon: Clock,
    array: ["0-1 years", "1-3 years", "3-5 years", "5+ years"],
  },
  {
    filterType: "Salary",
    icon: DollarSign,
    array: ["0-5 LPA", "5-10 LPA", "10-15 LPA", "15+ LPA"],
  },
];

const FilterCard = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const [activeFilters, setActiveFilters] = useState({});
  const dispatch = useDispatch();

  const handleChange = (value) => {
    setSelectedValue(value);
  };

  const clearFilters = () => {
    setSelectedValue("");
    setActiveFilters({});
    dispatch(setSearchedQuery(""));
  };

  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-blue-600" />
          <h1 className="font-bold text-lg text-gray-900">Filter Jobs</h1>
        </div>
        {selectedValue && (
          <button
            onClick={clearFilters}
            className="flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-800 transition-colors"
          >
            <X className="w-4 h-4" />
            <span>Clear</span>
          </button>
        )}
      </div>

      <div className="border-t border-gray-200"></div>

      {/* Filters */}
      <RadioGroup value={selectedValue} onValueChange={handleChange} className="space-y-6">
        {filterData.map((data, index) => {
          const IconComponent = data.icon;
          return (
            <div key={index} className="space-y-3">
              <div className="flex items-center space-x-2">
                <IconComponent className="w-4 h-4 text-gray-500" />
                <h2 className="font-semibold text-gray-900">{data.filterType}</h2>
              </div>

              <div className="space-y-2 pl-6">
                {data.array.map((item, indx) => {
                  const itemId = `filter-${index}-${indx}`;
                  const isSelected = selectedValue === item;
                  return (
                    <div key={itemId} className="flex items-center space-x-3">
                      <RadioGroupItem 
                        value={item} 
                        id={itemId}
                        className="text-blue-600"
                      />
                      <label 
                        htmlFor={itemId}
                        className={`text-sm cursor-pointer transition-colors ${
                          isSelected 
                            ? 'text-blue-600 font-medium' 
                            : 'text-gray-700 hover:text-gray-900'
                        }`}
                      >
                        {item}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </RadioGroup>

      {/* Selected Filter Display */}
      {selectedValue && (
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700">
              <strong>Active Filter:</strong> {selectedValue}
            </span>
            <button
              onClick={clearFilters}
              className="text-blue-600 hover:text-blue-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterCard;

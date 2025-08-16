import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { Button } from "../ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";
import { 
  Code, 
  Database, 
  Layers, 
  BarChart3, 
  Cloud, 
  Brain, 
  Shield, 
  Users, 
  Palette,
  Video,
  Briefcase
} from "lucide-react";

const categoryIcons = {
  "Frontend Developer": Code,
  "Backend Developer": Database,
  "Full Stack Developer": Layers,
  "Mern Developer": Layers,
  "Data Scientist": BarChart3,
  "DevOps Engineer": Cloud,
  "Machine Learning Engineer": Brain,
  "Artificial Intelligence Engineer": Brain,
  "Cybersecurity Engineer": Shield,
  "Product Manager": Users,
  "UX/UI Designer": Palette,
  "Graphics Engineer": Palette,
  "Graphics Designer": Palette,
  "Video Editor": Video,
};

const Category = [
  "Frontend Developer",
  "Backend Developer", 
  "Full Stack Developer",
  "Mern Developer",
  "Data Scientist",
  "DevOps Engineer",
  "Machine Learning Engineer",
  "Artificial Intelligence Engineer",
  "Cybersecurity Engineer",
  "Product Manager",
  "UX/UI Designer",
  "Graphics Engineer",
  "Graphics Designer",
  "Video Editor",
];

const Categories = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const searchjobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <section className="section-padding bg-white">
      <div className="page-container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
            <Briefcase className="w-4 h-4" />
            <span>Browse by Category</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore Job
            <span className="text-purple-600 ml-2">Categories</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find opportunities in your field of expertise. Browse through our 
            comprehensive list of job categories.
          </p>
        </div>

        {/* Categories Carousel */}
        <Carousel className="w-full max-w-6xl mx-auto">
          <CarouselContent className="-ml-4">
            {Category.map((category, index) => {
              const IconComponent = categoryIcons[category] || Briefcase;
              return (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <div
                    onClick={() => searchjobHandler(category)}
                    className="group cursor-pointer bg-white rounded-xl border border-gray-200 p-6 hover:border-purple-300 hover:shadow-lg transition-all duration-200"
                  >
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <IconComponent className="w-6 h-6 text-purple-600" />
                      </div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                        {category}
                      </h3>
                      <span className="text-xs text-gray-500 group-hover:text-purple-500 transition-colors">
                        View Jobs →
                      </span>
                    </div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12" />
          <CarouselNext className="hidden md:flex -right-12" />
        </Carousel>
      </div>
    </section>
  );
};

export default Categories;

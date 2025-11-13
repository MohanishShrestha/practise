import React from "react";

interface CardProps {
  image: string;
  title: string;
  description: string;
}

const Card: React.FC<CardProps> = ({ image, title, description }) => {
  return (
    <div
      className="bg-white rounded-2xl shadow-xl p-6 text-center max-w-xs 
      group hover:bg-blue-300 hover:-translate-y-2 hover:shadow-2xl 
      transition-all duration-500 ease-out"
    >
      {/* Icon */}
      <div className="flex justify-center mb-4 ">
        <img src={image} alt={title} className="w-16 h-16 " />
      </div>

      {/* Title */}
      <h3 className="font-semibold text-lg mb-2 text-gray-900 group-hover:text-white">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-600 leading-relaxed group-hover:text-white">
        {description}
      </p>
    </div>
  );
};

export default Card;

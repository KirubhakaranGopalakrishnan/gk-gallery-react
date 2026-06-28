import React from "react";

function ImageCard({ image }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-200">
      <img
        src={image.url}
        alt={image.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-base font-semibold text-gray-900 mb-1">
          {image.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed">
          {image.description}
        </p>
      </div>
    </div>
  );
}

export default ImageCard;

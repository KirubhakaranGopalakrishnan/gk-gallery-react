import React from "react";
import ImageCard from "./ImageCard";

function Gallery({ images }) {
  return (
    <>
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Image Gallery
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} />
        ))}
      </div>
    </>
  );
}

export default Gallery;

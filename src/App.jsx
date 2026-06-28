import React from "react";
import Gallery from "./components/Gallery";
import images from "./data/images";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-5xl mx-auto">
        <Gallery images={images} />
      </div>
    </div>
  );
}

export default App;

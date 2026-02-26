import React, { useState, useRef } from "react";

const App = () => {
  const [showLeft, setShowLeft] = useState(true);
  const rightMenuRef = useRef(null);

  const RightMenu = () => {
    if (rightMenuRef.current.style.display === "none") {
      rightMenuRef.current.style.display = "block";
    } else {
      rightMenuRef.current.style.display = "none";
    }
  };

  return (
    <div className="container mx-auto max-w-8xl text-black flex justify-between items-start p-8 gap-8">
      <div className="left menu bg-gray-200 p-6 rounded-xl shadow-lg w-1/2">
        <h1 className="text-2xl font-bold mb-4">Left Menu</h1>
        <button
          onClick={() => setShowLeft(!showLeft)}
          className="bg-blue-300 text-white px-4 py-2 rounded mb-4 hover:bg-blue-400 hover:text-black hover:font-bold"
        >
          {showLeft ? " Hide Menu " : " Show Menu "}
        </button>
        {showLeft && (
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-red-500">Home</a></li>
            <li><a href="#" className="hover:text-red-500">About</a></li>
            <li><a href="#" className="hover:text-red-500">Contact</a></li>
          </ul>
        )}
      </div>
      <div className="right menu bg-gray-300 p-6 rounded-xl shadow-lg w-1/2">
        <h1 className="text-2xl font-bold mb-4">Right Menu</h1>
        <button
          onClick={RightMenu}
          className="bg-red-300 text-white px-4 py-2 rounded mb-4 hover:bg-red-400"
        >
          Right Menu
        </button>
        <ul ref={rightMenuRef} className="space-y-2">
          <li><a href="#" className="hover:text-red-600">Services</a></li>
          <li><a href="#" className="hover:text-red-600">Blogs</a></li>
          <li><a href="#" className="hover:text-red-600">Courses</a></li>
        </ul>
      </div>
    </div>
  );
};

export default App;
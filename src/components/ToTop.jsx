import React from "react";
import { FiArrowUp } from "react-icons/fi";

export const ToTop = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div>
      <button
        onClick={scrollToTop}
        className="w-11 h-11 rounded-full bg-cyan-500 text-black flex items-center justify-center hover:bg-cyan-400 transition cursor-pointer"
      >
        <FiArrowUp size={20} />
      </button>
    </div>
  );
};

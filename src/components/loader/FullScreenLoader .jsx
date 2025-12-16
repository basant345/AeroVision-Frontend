import React from "react";

const FullScreenLoader = () => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white space-y-4">
      <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      <p className="text-lg font-medium text-center max-w-sm">
        The deep learning model is predicting,<br /> please wait for some moments...
      </p>
    </div>
  );
};

export default FullScreenLoader;

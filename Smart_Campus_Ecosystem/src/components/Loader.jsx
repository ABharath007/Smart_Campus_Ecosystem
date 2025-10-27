import React from 'react';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

export default function Loader({ fullScreen = false, message = 'Loading...' }) {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
        <div className="bg-gray-800 rounded-lg p-8 flex flex-col items-center border border-gray-700">
          <AiOutlineLoading3Quarters className="animate-spin text-4xl text-blue-500 mb-4" />
          <p className="text-gray-300 font-semibold">{message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <AiOutlineLoading3Quarters className="animate-spin text-4xl text-blue-500 mb-4" />
      <p className="text-gray-300 font-semibold">{message}</p>
    </div>
  );
}

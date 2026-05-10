import React from "react";
import { FaTrashAlt } from "react-icons/fa";

const ConfirmModal = ({
  isOpen,
  title,
  message,
  onConfirm,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 animate-scaleIn">
        
        {/* ICON */}
        <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-red-100 mb-4">
          <FaTrashAlt className="text-red-500 text-2xl" />
        </div>

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-center text-gray-800">
          {title}
        </h2>

        {/* MESSAGE */}
        <p className="text-center text-gray-500 mt-2 leading-relaxed">
          {message}
        </p>

        {/* BUTTONS */}
        <div className="flex items-center justify-center gap-4 mt-6">
          
          <button
            onClick={onClose}
            className="px-5 py-2 cursor-pointer rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-5 py-2 cursor-pointer rounded-xl bg-red-500 text-white hover:bg-red-600 transition shadow-md"
          >
            Delete
          </button>

        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
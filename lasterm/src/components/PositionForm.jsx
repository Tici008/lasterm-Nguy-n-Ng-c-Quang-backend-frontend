import React, { useState } from "react";
import { X, Save } from "lucide-react";

export default function PositionForm({ onClose }) {
  // State để lưu trạng thái Hoạt động/Ngừng của vị trí công tác
  const [status, setStatus] = useState("active");

  return (
    // Lớp overlay màu đen mờ bao phủ toàn màn hình
    <div className="fixed inset-0 bg-black/30 flex justify-end z-50">
      {/* Container của Drawer (trượt từ phải sang) */}
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        {/* Phần Header của Drawer */}
        <div className="flex items-center p-6 border-b border-gray-200">
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 mr-4 transition-colors"
          >
            <X size={24} />
          </button>
          <h2 className="text-xl font-medium text-gray-800">Vị trí công tác</h2>
        </div>

        {/* Phần Nội dung chính (Form Body) */}
        <div className="p-6 flex-1 overflow-y-auto space-y-6">
          {/* Trường nhập Mã */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <span className="text-red-500 mr-1">*</span>Mã
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Trường nhập Tên */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <span className="text-red-500 mr-1">*</span>Tên
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Trường nhập Mô tả */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <span className="text-red-500 mr-1">*</span>Mô tả
            </label>
            <textarea
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 resize-none transition-all"
            ></textarea>
          </div>

          {/* Nút chọn Trạng thái (Toggle buttons) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="text-red-500 mr-1">*</span>Trạng thái
            </label>
            <div className="flex border border-gray-300 rounded-md overflow-hidden w-fit">
              <button
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  status === "active"
                    ? "bg-indigo-600 text-white" // Style khi chọn Hoạt động
                    : "bg-white text-gray-700 hover:bg-gray-50" // Style mặc định
                }`}
                onClick={() => setStatus("active")}
              >
                Hoạt động
              </button>
              <button
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  status === "inactive"
                    ? "bg-indigo-600 text-white" // Style khi chọn Ngừng
                    : "bg-white text-gray-700 hover:bg-gray-50" // Style mặc định
                }`}
                onClick={() => setStatus("inactive")}
              >
                Ngừng
              </button>
            </div>
          </div>
        </div>

        {/* Phần Footer chứa nút Lưu */}
        <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="flex items-center space-x-2 px-6 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition-colors shadow-sm"
          >
            <Save size={16} />
            <span>Lưu</span>
          </button>
        </div>
      </div>
    </div>
  );
}

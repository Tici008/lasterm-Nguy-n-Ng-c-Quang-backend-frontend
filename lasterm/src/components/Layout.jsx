import React from "react";
import { Users, Briefcase } from "lucide-react";

export default function Layout({ children, currentView, onViewChange }) {
  return (
    // Container chính bao phủ toàn bộ màn hình (h-screen)
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900">
      {/* Sidebar (Thanh điều hướng bên trái) */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Tiêu đề ứng dụng */}
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-indigo-600">EduManage</h1>
        </div>

        {/* Các nút điều hướng */}
        <nav className="flex-1 p-4 space-y-2">
          {/* Nút chuyển sang màn hình Quản lý Giáo viên */}
          <button
            onClick={() => onViewChange("teacherList")}
            className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-left transition-colors ${
              currentView.startsWith("teacher")
                ? "bg-indigo-50 text-indigo-700" // Style khi đang được chọn
                : "text-gray-600 hover:bg-gray-100" // Style mặc định
            }`}
          >
            <Users size={20} />
            <span className="font-medium">Giáo viên</span>
          </button>

          {/* Nút chuyển sang màn hình Quản lý Vị trí công tác */}
          <button
            onClick={() => onViewChange("positionList")}
            className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-left transition-colors ${
              currentView.startsWith("position")
                ? "bg-indigo-50 text-indigo-700" // Style khi đang được chọn
                : "text-gray-600 hover:bg-gray-100" // Style mặc định
            }`}
          >
            <Briefcase size={20} />
            <span className="font-medium">Vị trí công tác</span>
          </button>
        </nav>
      </aside>

      {/* Main Content (Khu vực hiển thị nội dung chính bên phải) */}
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}

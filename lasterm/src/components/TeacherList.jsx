import React from "react";
import { Plus, RefreshCw, Eye } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";

// Dữ liệu mẫu (Mock data) để hiển thị giao diện giống như trong ảnh thiết kế
const mockTeachers = [
  {
    id: "0798333082",
    name: "Phạm Đức Trung",
    email: "phductrung@school.edu.vn",
    phone: "07854933433",
    avatar: "https://picsum.photos/seed/trung/40/40",
    degree: "Thạc sĩ",
    major: "Y Đa Khoa",
    department: "N/A",
    position: "Cán Bộ Y Tế",
    address: "Hà Nội",
    status: "Đang công tác",
  },
  {
    id: "1031019996",
    name: "Nguyễn Minh Trung",
    email: "minhtrung@school.edu.vn",
    phone: "07756367450",
    avatar: "https://picsum.photos/seed/minhtrung/40/40",
    degree: "Cử nhân",
    major: "Kỹ Thuật Xây Dựng",
    department: "N/A",
    position: "Giáo viên bộ môn",
    address: "Thanh Hóa",
    status: "Đang công tác",
  },
  {
    id: "2246882558",
    name: "Trần Thiên Kim",
    email: "thienkim@school.edu.vn",
    phone: "08756367449",
    avatar: "https://picsum.photos/seed/kim/40/40",
    degree: "Cử nhân",
    major: "Tiếng Anh",
    department: "N/A",
    position: "Giáo viên bộ môn",
    address: "Quảng Bình",
    status: "Đang công tác",
  },
];

export default function TeacherList({ onCreateNew }) {
  const [teachers, setTeachers] = useState([]);
  useEffect(() => {
    const fetchTeachers = async () => {
      const res = await axios.get("http://localhost:8080/api/teachers");
      console.log(res);
      setTeachers(res.data.data.teacherList);
    };
    fetchTeachers();
  }, []);
  return (
    <div className="p-6">
      {/* Phần Header: Tiêu đề và các nút thao tác */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Danh sách Giáo viên
        </h2>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
            <RefreshCw size={16} />
            <span>Làm mới</span>
          </button>
          <button
            onClick={onCreateNew}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            <Plus size={16} />
            <span>Tạo mới</span>
          </button>
        </div>
      </div>

      {/* Phần Bảng dữ liệu (Table) */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          {/* Tiêu đề các cột */}
          <thead className="bg-purple-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Mã
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Giáo viên
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trình độ (cao nhất)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Bộ môn
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                TT Công tác
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Địa chỉ
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hành động
              </th>
            </tr>
          </thead>

          {/* Nội dung bảng */}
          <tbody className="bg-white divide-y divide-gray-200">
            {teachers.map((teacher, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                {/* Cột Mã */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {teacher.code}
                </td>

                {/* Cột Giáo viên (Avatar + Tên + Email + SĐT) */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10"></div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {teacher.userId.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {teacher.userId.email}
                      </div>
                      <div className="text-sm text-gray-500">
                        {teacher.userId.phone}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Cột Trình độ */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    Bậc: {teacher.degrees.typeOfDeg}
                  </div>
                  <div className="text-sm text-gray-500">
                    Chuyên ngành: {teacher.degrees.major}
                  </div>
                </td>

                {/* Các cột thông tin khác */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {teacher.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {teacher.teacherPositionId.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {teacher.userId.address}
                </td>

                {/* Cột Trạng thái (Badge) */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-md bg-green-100 text-green-700">
                    {teacher.status}
                  </span>
                </td>

                {/* Cột Hành động */}
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-gray-400 hover:text-gray-600 flex items-center space-x-1 transition-colors">
                    <Eye size={16} />
                    <span>Chi tiết</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Phần Phân trang (Pagination) */}
        <div className="bg-white px-4 py-3 border-t border-gray-200 flex items-center justify-between sm:px-6">
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Tổng: <span className="font-medium text-indigo-600">23</span>
              </p>
            </div>
            <div>
              <nav
                className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                aria-label="Pagination"
              >
                <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-indigo-50 text-sm font-medium text-indigo-600 hover:bg-indigo-100 rounded-l-md">
                  1
                </button>
                <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  2
                </button>
                <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-r-md">
                  3
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

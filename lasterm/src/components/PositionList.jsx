import React from "react";
import { Settings, Plus, RefreshCw } from "lucide-react";

// Dữ liệu mẫu cho danh sách Vị trí công tác
const mockPositions = [
  {
    id: "TTS",
    name: "Thực tập sinh",
    status: "Hoạt động",
    desc: "Giáo viên thực tập sinh tại trường",
  },
  {
    id: "GVBM",
    name: "Giáo viên bộ môn",
    status: "Hoạt động",
    desc: "Giáo viên bộ môn giảng dạy tại trường",
  },
  {
    id: "TBM",
    name: "Trưởng bộ môn",
    status: "Hoạt động",
    desc: "Trưởng bộ môn giảng dạy tại trường",
  },
  {
    id: "HT",
    name: "Hiệu trưởng",
    status: "Hoạt động",
    desc: "Hiệu trưởng tại trường học",
  },
  {
    id: "HP",
    name: "Hiệu phó",
    status: "Hoạt động",
    desc: "Phó hiệu trưởng tại trường học",
  },
  {
    id: "CBYT",
    name: "Cán Bộ Y Tế",
    status: "Hoạt động",
    desc: "Hỗ trợ công việc Y Tế",
  },
];

export default function PositionList({ onCreateNew }) {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Danh sách Vị trí công tác
        </h2>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
            <RefreshCw size={16} />
            <span>Làm mới</span>
          </button>
          <button
            onClick={onCreateNew}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Plus size={16} />
            <span>Tạo</span>
          </button>
        </div>
      </div>

      {/* Bảng dữ liệu */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-purple-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                STT
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Mã
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tên
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Mô tả
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {mockPositions.map((pos, index) => (
              <tr key={pos.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {index + 1}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {pos.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {pos.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-md bg-green-100 text-green-700">
                    {pos.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {pos.desc}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <Settings size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { X, Upload, Save, Plus } from "lucide-react";

export default function TeacherForm({ onClose }) {
  const [formData, setFormData] = useState({
    userId: "",
    isActive: true,
    startDate: "",
    degrees: {
      typeOfDeg: "",
      school: "",
      major: "",
      year: "",
      isGraduated: false,
    },
  });
  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Nút đóng form ở góc trên bên trái */}
      <div
        className="flex items-center mb-6 text-gray-600 hover:text-gray-900 cursor-pointer w-fit transition-colors"
        onClick={onClose}
      >
        <X size={20} className="mr-2" />
        <h2 className="text-xl font-medium">Tạo thông tin giáo viên</h2>
      </div>

      {/* Container chính của Form */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Cột bên trái: Khu vực tải ảnh đại diện lên */}
          <div className="w-full md:w-1/4 flex flex-col items-center">
            <div className="w-48 h-48 bg-gray-50 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-gray-300 cursor-pointer hover:bg-gray-100 transition-colors">
              <Upload size={24} className="text-gray-400 mb-2" />
              <span className="text-sm text-gray-500 font-medium">
                Upload file
              </span>
              <span className="text-xs text-gray-400 mt-1">Chọn ảnh</span>
            </div>
          </div>

          {/* Cột bên phải: Các trường nhập liệu (Inputs) */}
          <div className="w-full md:w-3/4 space-y-8">
            {/* Nhóm 1: Thông tin cá nhân */}
            <section>
              <h3 className="text-lg font-medium text-gray-800 border-b border-gray-200 pb-2 mb-4">
                Thông tin cá nhân
              </h3>
              {/* Sử dụng CSS Grid để chia thành 2 cột trên màn hình lớn */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <span className="text-red-500 mr-1">*</span>Họ và tên
                  </label>
                  <input
                    type="text"
                    placeholder="VD: Nguyễn Văn A"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <span className="text-red-500 mr-1">*</span>Ngày sinh
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-gray-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <span className="text-red-500 mr-1">*</span>Số điện thoại
                  </label>
                  <input
                    type="tel"
                    placeholder="Nhập số điện thoại"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <span className="text-red-500 mr-1">*</span>Email
                  </label>
                  <input
                    type="email"
                    placeholder="example@school.edu.vn"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <span className="text-red-500 mr-1">*</span>Số CCCD
                  </label>
                  <input
                    type="text"
                    placeholder="Nhập số CCCD"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <span className="text-red-500 mr-1">*</span>Địa chỉ
                  </label>
                  <input
                    type="text"
                    placeholder="Địa chỉ thường trú"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>
            </section>

            {/* Nhóm 2: Thông tin công tác */}
            <section>
              <h3 className="text-lg font-medium text-gray-800 border-b border-gray-200 pb-2 mb-4">
                Thông tin công tác
              </h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <span className="text-red-500 mr-1">*</span>Vị trí công tác
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-gray-500 transition-all">
                  <option value="">Chọn các vị trí công tác</option>
                  <option value="gvbm">Giáo viên bộ môn</option>
                  <option value="ht">Hiệu trưởng</option>
                </select>
              </div>
            </section>

            {/* Nhóm 3: Học vị (Bằng cấp) */}
            <section>
              <div className="flex justify-between items-center border-b border-gray-200 pb-2 mb-4">
                <h3 className="text-lg font-medium text-gray-800">Học vị</h3>
                <button className="flex items-center space-x-1 px-3 py-1.5 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
                  <Plus size={14} />
                  <span>Thêm</span>
                </button>
              </div>

              {/* Bảng trống hiển thị khi chưa có dữ liệu học vị */}
              <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-purple-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Bậc
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Trường
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Chuyên ngành
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Trạng thái
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Tốt nghiệp
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        colSpan="5"
                        className="px-4 py-12 text-center text-gray-400"
                      >
                        <div className="flex flex-col items-center justify-center">
                          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                            <span className="text-gray-300 text-xl">📁</span>
                          </div>
                          <p className="text-sm font-medium">Trống</p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>

        {/* Phần Footer: Chứa nút Lưu */}
        <div className="mt-8 pt-4 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="flex items-center space-x-2 px-6 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
          >
            <Save size={16} />
            <span>Lưu</span>
          </button>
        </div>
      </div>
    </div>
  );
}

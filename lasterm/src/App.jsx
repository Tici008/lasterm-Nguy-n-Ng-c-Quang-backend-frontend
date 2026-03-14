import React, { useState } from "react";
import Layout from "./components/Layout";
import TeacherList from "./components/TeacherList";
import TeacherForm from "./components/TeacherForm";
import PositionList from "./components/PositionList";
import PositionForm from "./components/PositionForm";

export default function App() {
  // State quản lý màn hình hiện tại đang được hiển thị
  // Mặc định khi mở app sẽ hiển thị danh sách giáo viên ('teacherList')
  const [currentView, setCurrentView] = useState("teacherList");
  const handleSubmit = async () => {
    const res = await axios.post(
      "http://localhost:8080/api/teachers",
      formData,
    );
    console.log(res.data);
    setCurrentView("teacherList");
  };
  // Hàm này quyết định component nào sẽ được render dựa trên state currentView
  const renderView = () => {
    switch (currentView) {
      case "teacherList":
        // Truyền hàm chuyển sang màn hình 'teacherForm' khi bấm nút Tạo mới
        return (
          <TeacherList onCreateNew={() => setCurrentView("teacherForm")} />
        );
      case "teacherForm":
        // Truyền hàm quay lại màn hình 'teacherList' khi bấm nút Đóng/Lưu
        return <TeacherForm onClose={handleSubmit} />;
      case "positionList":
        return (
          <PositionList onCreateNew={() => setCurrentView("positionForm")} />
        );
      case "positionForm":
        // PositionForm là một Drawer (hiển thị đè lên trên),
        // nên ta vẫn render PositionList ở dưới nền để giao diện đẹp hơn
        return (
          <>
            <PositionList onCreateNew={() => setCurrentView("positionForm")} />
            <PositionForm onClose={() => setCurrentView("positionList")} />
          </>
        );
      default:
        return (
          <TeacherList onCreateNew={() => setCurrentView("teacherForm")} />
        );
    }
  };

  return (
    // Component Layout chứa Sidebar và khung hiển thị nội dung chính
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </Layout>
  );
}

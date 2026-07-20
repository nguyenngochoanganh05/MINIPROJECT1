import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import CourseDashboard from "./pages/CourseDashboard";
import UserDashboard  from "./pages/UserDashboard";
import CourseDetail from "./pages/CourseDetail";
import OrganizationDashboard from "./pages/OrganizationDashboard";
import OrganizationUserDashboard from "./pages/OrganizationUserDashboard";
import OrganizationCourseDashboard from "./pages/OrganizationCourseDashboard";
import NotificationPage from "./pages/Notification";
import ApprovalCenter from "./pages/ApprovalCenter";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext"; // Thêm mới
import { ThemeProvider } from "./context/ThemeContext"; // Thêm mới
import Header from "./layout/Header"; 

function App() {
    return (
        <AuthProvider>
            <LanguageProvider>
                <ThemeProvider>
                    <BrowserRouter>
                        <Header />
                        <Routes>
                            {/* Đường dẫn mặc định (Trang chủ) */}
                            <Route path="/" element={<Home />} />
                            
                            {/* Đường dẫn đăng nhập */}
                            <Route path="/login" element={<Login />} />
                            
                            {/* Đường dẫn đăng ký */}
                            <Route path="/register" element={<Register />} />

                            <Route path="/notifications" element = {<NotificationPage />} />
                            <Route path="/me" element={<Profile />} />

                            <Route path="/course-dashboard" element={<CourseDashboard />} />
                            <Route path="/user-dashboard" element={<UserDashboard />} />
                            <Route path="/organization-dashboard" element={<OrganizationDashboard />} />
                            <Route path="/approval-center" element={<ApprovalCenter />} />
                            <Route path="/courses/:id" element={<CourseDetail />} />
                            <Route path="/organization/:id/users" element={<OrganizationUserDashboard />} />
                            <Route path="/organization/:id/courses" element={<OrganizationCourseDashboard />} />
                        </Routes>
                    </BrowserRouter>
                </ThemeProvider>
            </LanguageProvider>
        </AuthProvider>
    );
}

export default App;
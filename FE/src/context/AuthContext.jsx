import { createContext, useState, useEffect, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const userData = localStorage.getItem("user");
        if (userData && userData !== "undefined") {
            try {
                return JSON.parse(userData);
            } catch (error) {
                console.error("Dữ liệu user trong localStorage bị lỗi:", error);
                localStorage.removeItem("user");
            }
        }
        return null;
    });

    // loading ban đầu sẽ phụ thuộc vào việc đã có user sẵn chưa
    const [loading, setLoading] = useState(!user);

    useEffect(() => {
        // Nếu state đã có user từ hàm khởi tạo phía trên, tắt loading luôn
        setLoading(false);
    }, []);

    const login = (userData, token) => {
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", token);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    const hasRole = (requiredRoles) => {
        if (!user || !user.roleName) return false;

        // 1. Luôn đưa roleName về dạng mảng để dễ xử lý
        const userRoles = Array.isArray(user.roleName) ? user.roleName : [user.roleName];
        
        // 2. Chuyển requiredRoles đầu vào thành mảng nếu nó là chuỗi đơn
        const required = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];
        
        // 3. Kiểm tra: xem có ít nhất 1 role của user khớp với danh sách yêu cầu không
        // Chúng ta dùng .some() để kiểm tra sự tồn tại
        return required.some(reqRole => {
            const targetRole = reqRole.startsWith("ROLE_") ? reqRole.toUpperCase() : `ROLE_${reqRole.toUpperCase()}`;
            return userRoles.includes(targetRole);
        });
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading, hasRole }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
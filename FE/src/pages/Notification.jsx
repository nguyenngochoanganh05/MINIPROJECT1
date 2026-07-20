import React from "react";
import { NotificationCenter } from "../component/notification/NotificationCenter"; // Đảm bảo đường dẫn tới file này đúng

function NotificationPage() {
  return (
  <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] transition-colors duration-200">      
    <NotificationCenter />

    </div>
  );
}

export default NotificationPage;

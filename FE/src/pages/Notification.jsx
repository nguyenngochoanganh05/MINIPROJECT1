import React from "react";
import { NotificationCenter } from "../component/notification/NotificationCenter"; // Đảm bảo đường dẫn tới file này đúng

function NotificationPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
        <NotificationCenter />

    </div>
  );
}

export default NotificationPage;
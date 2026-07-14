import React, { useMemo, useState, useEffect } from "react";
import { Bell, User, Globe, CheckCheck, BellOff } from "lucide-react";
import { NotificationItem } from "./NotificationItem";
import { NotifyApi } from "../../api/notificationApi"; 
import { useAuth } from "../../context/AuthContext";
import Pagination from "../common/Pagination"; // Import component phân trang dùng chung của hệ thống

export function NotificationCenter() {
    const { user, loading: authLoading } = useAuth();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    
    const [tab, setTab] = useState("personal"); // personal | general
    const [filter, setFilter] = useState("all"); // all | unread
    
    // Quản lý Phân trang động
    const [page, setPage] = useState(1);
    const [paging, setPaging] = useState({
        page: 1,
        size: 10,
        totalPages: 1,
        totalElements: 0
    });

    // LOGIC TẢI DỮ LIỆU TỪ API (Tự chạy lại khi chuyển trang)
    const loadNotifications = async () => {
        if (authLoading || !user?.id) return;
        try {
            setLoading(true);
            const response = await NotifyApi.getById(user.id, page, paging.size);
            
            const notifyList = response?.items || response?.data?.items || [];
            
            // Map lại dữ liệu để tương thích với UI (đề phòng trường hợp API trả về isRead thay vì read)
            const normalizedList = notifyList.map(n => ({
                ...n,
                read: n.read ?? n.isRead ?? false 
            }));

            setItems(normalizedList);
            
            // Cập nhật Paging từ backend trả về
            setPaging({
                page: response?.page || 1,
                size: response?.size || 10,
                totalPages: response?.totalPages || 1,
                totalElements: response?.totalElements || 0
            });
        } catch (error) {
            console.error("Lỗi tải danh sách thông báo:", error);
        } finally {
            setLoading(false);
        }
    };

    // Theo dõi thay đổi của User ID, Auth và Page để fetch lại
    useEffect(() => {
        loadNotifications();
    }, [user?.id, authLoading, page]);

    // PHÂN LOẠI DỮ LIỆU TRÊN UI
    const scoped = useMemo(() => {
        return items.filter((n) => {
            if (n.scope) return n.scope === tab;

            // Phân loại động nếu backend chưa có trường scope
            if (tab === "general") {
                return n.senderId === null || n.senderId === undefined;
            } else {
                return n.senderId !== null && n.senderId !== undefined;
            }
        });
    }, [items, tab]);

    const visible = useMemo(
        () => (filter === "unread" ? scoped.filter((n) => !n.read) : scoped),
        [scoped, filter]
    );

    // Tính toán số lượng thông báo chưa đọc động dựa trên dữ liệu của trang hiện tại
    const personalUnread = useMemo(() => {
        return items.filter((n) => (n.scope === "personal" || (n.senderId !== null && n.senderId !== undefined)) && !n.read).length;
    }, [items]);

    const generalUnread = useMemo(() => {
        return items.filter((n) => (n.scope === "general" || n.senderId === null || n.senderId === undefined) && !n.read).length;
    }, [items]);

    const totalUnread = personalUnread + generalUnread;
    const scopedUnread = scoped.filter((n) => !n.read).length;

    // THAO TÁC CẬP NHẬT TRẠNG THÁI QUA API VÀ REALTIME UI
    const toggleRead = async (id) => {
        // Cập nhật trạng thái ngay trên UI (Optimistic UI) giúp số đếm nhảy lập tức
        setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
        try {
            await NotifyApi.markAsRead(id);
        } catch (error) {
            console.error("Lỗi cập nhật trạng thái đọc:", error);
            loadNotifications();
        }
    };

    const dismiss = (id) => {
        setItems((prev) => prev.filter((n) => n.id !== id));
    };

    const markAllRead = async () => {
    // 1. Lấy danh sách thông báo chưa đọc trong tab hiện tại
      const unreadItemsInTab = scoped.filter((n) => !n.read);
      if (unreadItemsInTab.length === 0) return;

      try {
          // 2. Cập nhật UI lập tức (Optimistic UI) để số đếm nhảy về 0 ngay
          setItems((prev) =>
              prev.map((n) => {
                  // Kiểm tra xem thông báo này có nằm trong danh sách chưa đọc của Tab hiện tại không
                  const isMatch = unreadItemsInTab.some((unread) => unread.id === n.id);
                  return isMatch ? { ...n, read: true } : n;
              })
          );

          // 3. Gọi API đồng thời cho các thông báo chưa đọc
          await Promise.all(unreadItemsInTab.map((n) => NotifyApi.markAsRead(n.id)));
      } catch (error) {
          console.error("Lỗi đánh dấu tất cả đã đọc:", error);
          // Nếu lỗi thì rollback load lại dữ liệu từ server
          loadNotifications();
      }
  };

    const tabs = [
        { key: "personal", label: "Thông báo cá nhân", icon: User, count: personalUnread },
        { key: "general", label: "Thông báo chung", icon: Globe, count: generalUnread },
    ];

    if (authLoading || loading) {
        return (
            <div className="max-w-4xl mx-auto py-12 px-6 text-center text-gray-500 text-sm">
                Đang tải dữ liệu thông báo...
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-8 px-6 flex flex-col gap-6 animate-fade-in">
            {/* Header */}
            <header className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                        <Bell className="size-5.5" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Thông báo</h1>
                        <p className="text-sm text-gray-500 mt-0.5">
                            {totalUnread} thông báo chưa đọc trên trang này
                        </p>
                    </div>
                </div>
            </header>

            {/* Tabs */}
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-gray-100/80 p-1.5 border border-gray-200/20">
                {tabs.map((t) => {
                    const Icon = t.icon;
                    const active = tab === t.key;
                    return (
                        <button
                            key={t.key}
                            onClick={() => { setTab(t.key); setPage(1); }} // Reset về trang 1 khi đổi tab
                            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all ${
                                active 
                                    ? "bg-white text-gray-900 shadow-sm" 
                                    : "text-gray-500 hover:text-gray-900 hover:bg-white/40"
                            }`}
                        >
                            <Icon className="size-4" />
                            <span>{t.label}</span>
                            {t.count > 0 && (
                                <span className="ml-1 rounded-full bg-blue-50 border border-blue-100 px-2 py-0.5 text-xs font-bold text-blue-600">
                                    {t.count}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Toolbar */}
            <div className="flex items-center justify-between gap-3 mt-1">
                <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white p-1 shadow-inner-sm">
                    {["all", "unread"].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-all ${
                                filter === f 
                                    ? "bg-gray-900 text-white shadow-sm" 
                                    : "text-gray-500 hover:text-gray-900"
                            }`}
                        >
                            {f === "all" ? "Tất cả" : "Chưa đọc"}
                        </button>
                    ))}
                </div>

                <button
                    onClick={markAllRead}
                    disabled={scopedUnread === 0}
                    className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                    <CheckCheck className="size-4" />
                    Đánh dấu đã đọc
                </button>
            </div>

            {/* List */}
            {visible.length > 0 ? (
                <div className="space-y-4">
                    <ul className="flex flex-col gap-3">
                        {visible.map((n) => (
                            <NotificationItem 
                                key={n.id} 
                                notification={n} 
                                onToggleRead={toggleRead} 
                                onDismiss={dismiss} 
                            />
                        ))}
                    </ul>

                    {/* Thanh phân trang đồng bộ hệ thống */}
                    <div className="border-t border-gray-100 pt-5 flex justify-end">
                        <Pagination
                            page={paging.page}
                            totalPages={paging.totalPages}
                            onPageChange={setPage}
                        />
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-300 py-20 bg-white shadow-sm text-center">
                    <BellOff className="size-9 text-gray-400" />
                    <p className="text-sm font-medium text-gray-500">Không có thông báo nào trong mục này</p>
                </div>
            )}
        </div>
    );
}
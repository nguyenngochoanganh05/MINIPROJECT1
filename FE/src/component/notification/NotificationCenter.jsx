import React, { useMemo, useState, useEffect } from "react";
import { Bell, User, Globe, CheckCheck, BellOff } from "lucide-react";
import { NotificationItem } from "./NotificationItem";
import { NotifyApi } from "../../api/notificationApi"; 
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Tích hợp Hệ thống Đa ngôn ngữ
import Pagination from "../common/Pagination"; 
import NotificationDetailModal from "./NotificationDetailModal";

export function NotificationCenter() {
    const { user, loading: authLoading } = useAuth();
    const { t } = useLanguage(); // Khởi tạo hook dịch thuật hệ thống
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    
    const [tab, setTab] = useState("personal"); // personal | general
    const [filter, setFilter] = useState("all"); // all | unread
    
    // States điều khiển popup chi tiết thông báo
    const [detailOpen, setDetailOpen] = useState(false);
    const [selectedNotification, setSelectedNotification] = useState(null);

    // Quản lý Phân trang động
    const [page, setPage] = useState(1);
    const [paging, setPaging] = useState({
        page: 1,
        size: 10,
        totalPages: 1,
        totalElements: 0
    });

    // Tải danh sách dữ liệu thông báo từ API
    const loadNotifications = async () => {
        if (authLoading || !user?.id) return;
        try {
            setLoading(true);
            const response = await NotifyApi.getById(user.id, page, paging.size);
            const notifyList = response?.items || response?.data?.items || [];
            
            const normalizedList = notifyList.map(n => ({
                ...n,
                read: n.read ?? n.isRead ?? false 
            }));

            setItems(normalizedList);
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

    useEffect(() => {
        loadNotifications();
    }, [user?.id, authLoading, page]);

    // Phân loại dữ liệu hiển thị dựa trên bộ lọc nguồn gửi
    const scoped = useMemo(() => {
        return items.filter((n) => {
            if (n.scope) return n.scope === tab;

            const isSystem = n.senderName === null || n.senderName === undefined || n.senderName === "Unknown";
            if (tab === "general") {
                return isSystem;
            } else {
                return !isSystem;
            }
        });
    }, [items, tab]);

    const visible = useMemo(
        () => (filter === "unread" ? scoped.filter((n) => !n.read) : scoped),
        [scoped, filter]
    );

    // Tính toán số lượng tin nhắn chưa đọc động cho nhãn đếm
    const personalUnread = useMemo(() => {
        return items.filter((n) => {
            const isPersonal = n.scope === "personal" || (n.senderName !== null && n.senderName !== undefined && n.senderName !== "Unknown");
            return isPersonal && !n.read;
        }).length;
    }, [items]);

    const generalUnread = useMemo(() => {
        return items.filter((n) => {
            const isGeneral = n.scope === "general" || n.senderName === null || n.senderName === undefined || n.senderName === "Unknown";
            return isGeneral && !n.read;
        }).length;
    }, [items]);

    const scopedUnread = scoped.filter((n) => !n.read).length;

    // Xem chi tiết và thiết lập trạng thái đã đọc tin nhắn
    const handleViewDetail = async (notification) => {
        try {
            const alreadyRead = notification.read === true;
            const response = await NotifyApi.getDetail(notification.id); 
            const detailData = response?.data?.data || response?.data || response;

            setSelectedNotification({
                ...detailData,
                read: true 
            });
            setDetailOpen(true);

            if (!alreadyRead) {
                setItems((prev) =>
                    prev.map((n) => (n.id === notification.id ? { ...n, read: true } : n))
                );
            }
        } catch (error) {
            console.error("Lỗi khi tải chi tiết thông báo:", error);
            alert(t("loadDetailError") || "Không thể tải thông tin chi tiết thông báo.");
        }
    };

    const dismiss = (id) => {
        setItems((prev) => prev.filter((n) => n.id !== id));
    };

    const markAllRead = async () => {
        const unreadItemsInTab = scoped.filter((n) => !n.read);
        if (unreadItemsInTab.length === 0) return;

        try {
            setItems((prev) =>
                prev.map((n) => {
                    const isMatch = unreadItemsInTab.some((unread) => unread.id === n.id);
                    return isMatch ? { ...n, read: true } : n;
                })
            );
            await Promise.all(unreadItemsInTab.map((n) => NotifyApi.markAsRead(n.id)));
        } catch (error) {
            console.error("Lỗi đánh dấu tất cả đã đọc:", error);
            loadNotifications();
        }
    };

    const tabs = [
        { key: "personal", label: t("personalNotifications") || "Thông báo cá nhân", icon: User, count: personalUnread },
        { key: "general", label: t("generalNotifications") || "Thông báo chung", icon: Globe, count: generalUnread },
    ];

    return (
        <div className="max-w-4xl mx-auto py-8 px-6 flex flex-col gap-6 animate-fade-in text-slate-900 dark:text-slate-100">
            {/* Header */}
            <header className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-500/10 shrink-0">
                        <Bell className="size-5.5" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                            {t("notificationsTitle") || "Thông báo"}
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                            {loading ? t("loading") || "Đang tải..." : `${scopedUnread} ${t("unreadOnTabCount") || "thông báo chưa đọc trong mục này"}`}
                        </p>
                    </div>
                </div>
            </header>

            {/* Phân nhóm Tabs */}
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100/80 dark:bg-[#0f172a]/40 p-1.5 border border-slate-200/40 dark:border-slate-800/40">
                {tabs.map((t) => {
                    const Icon = t.icon;
                    const active = tab === t.key;
                    return (
                        <button
                            key={t.key}
                            onClick={() => { setTab(t.key); setPage(1); }} 
                            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                                active 
                                    ? "bg-white dark:bg-[#151f32] text-slate-900 dark:text-white shadow-xs border border-slate-200/30 dark:border-slate-700/30" 
                                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white/40 dark:hover:bg-[#151f32]/30"
                            }`}
                        >
                            <Icon className="size-4" />
                            <span>{t.label}</span>
                            {t.count > 0 && (
                                <span className="ml-1 rounded-md bg-blue-50 dark:bg-blue-950/40 border border-blue-100/50 dark:border-blue-900/40 px-1.5 py-0.5 text-[10px] font-bold text-blue-600 dark:text-blue-400">
                                    {t.count}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Thanh công cụ lọc trạng thái đọc */}
            <div className="flex items-center justify-between gap-3 mt-0.5">
                <div className="flex items-center gap-1 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#151f32] p-1 shadow-xs">
                    {["all", "unread"].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                                filter === f 
                                    ? "bg-slate-900 dark:bg-slate-700 text-white shadow-xs" 
                                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                            }`}
                        >
                            {f === "all" ? (t("allFilter") || "Tất cả") : (t("unreadFilter") || "Chưa đọc")}
                        </button>
                    ))}
                </div>

                <button
                    onClick={markAllRead}
                    disabled={scopedUnread === 0 || loading}
                    className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                    <CheckCheck className="size-4" />
                    {t("markAllReadBtn") || "Đánh dấu đã đọc"}
                </button>
            </div>

            {/* Danh sách thông báo */}
            {loading ? (
                <div className="text-center py-20 text-slate-500 dark:text-slate-400 font-medium">
                    {t("loading") || "Đang tải..."}
                </div>
            ) : visible.length > 0 ? (
                <div className="space-y-4">
                    <ul className="flex flex-col gap-3">
                        {visible.map((n) => (
                            <NotificationItem 
                                key={n.id} 
                                notification={n} 
                                onDismiss={dismiss} 
                                onViewDetail={() => handleViewDetail(n)} 
                            />
                        ))}
                    </ul>

                    {/* Phân trang hệ thống */}
                    <div className="border-t border-slate-100 dark:border-slate-800/80 pt-5 flex justify-end">
                        <Pagination
                            currentPage={paging.page}
                            totalPages={paging.totalPages}
                            onPageChange={setPage}
                        />
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 py-20 bg-white/50 dark:bg-[#151f32]/20 shadow-xs text-center">
                    <BellOff className="size-9 text-slate-400 dark:text-slate-600" />
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        {t("noNotificationsFound") || "Không có thông báo nào trong mục này"}
                    </p>
                </div>
            )}

            {/* Modal xem chi tiết thông báo */}
            <NotificationDetailModal
                open={detailOpen}
                notification={selectedNotification}
                onClose={() => { setDetailOpen(false); setSelectedNotification(null); }}
            />
        </div>
    );
}
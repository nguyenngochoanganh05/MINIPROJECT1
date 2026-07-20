import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
    const { lang, setLang, t } = useLanguage();
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="p-4 flex justify-between items-center bg-white dark:bg-gray-800 text-gray-950 dark:text-gray-50 border-b dark:border-gray-700">
            {/* Sử dụng hàm t(key) để tự động dịch tiêu đề UI */}
            <h1 className="text-xl font-bold">{t("dashboard")}</h1>

            <div className="flex items-center gap-4">
                {/* 1. Nút Đổi Ngôn Ngữ */}
                <select 
                    value={lang} 
                    onChange={(e) => setLang(e.target.value)}
                    className="p-1 border rounded bg-transparent dark:bg-gray-700 text-sm"
                >
                    <option value="vi" className="text-black">Tiếng Việt</option>
                    <option value="en" className="text-black">English</option>
                </select>

                {/* 2. Nút Đổi Theme (Light/Dark) */}
                <button 
                    onClick={toggleTheme}
                    className="p-2 border rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 text-sm"
                >
                    {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
                </button>
            </div>
        </header>
    );
}
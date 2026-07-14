import { BookOpen, Users, DollarSign, Star } from "lucide-react";

function StatisticCard({ title, value, icon: Icon, colorClass, bgClass }) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-start gap-4 hover:shadow-md transition-all">
            <div className={`p-3 rounded-lg ${bgClass} ${colorClass}`}>
                <Icon size={24} />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">{value}</h2>
            </div>
        </div>
    );
}

function CourseStatistics({ totalCourses = 0, totalStudents = 0, revenue = 0, rating = 0 }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <StatisticCard
                title="Tổng khóa học"
                value={totalCourses}
                icon={BookOpen}
                colorClass="text-blue-600"
                bgClass="bg-blue-50"
            />
            {/* <StatisticCard
                title="Học viên"
                value={totalStudents}
                icon={Users}
                colorClass="text-emerald-600"
                bgClass="bg-emerald-50"
            /> */}
            {/* <StatisticCard
                title="Doanh thu"
                value={`${Number(revenue).toLocaleString("vi-VN")} đ`}
                icon={DollarSign}
                colorClass="text-amber-600"
                bgClass="bg-amber-50"
            />
            <StatisticCard
                title="Đánh giá"
                value={rating}
                icon={Star}
                colorClass="text-rose-600"
                bgClass="bg-rose-50"
            /> */}
        </div>
    );
}

export default CourseStatistics;
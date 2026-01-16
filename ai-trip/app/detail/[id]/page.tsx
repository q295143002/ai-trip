import { notFound } from "next/navigation";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import { getTripById } from "@/lib/data";
import { Trip } from "@/types/trip";

interface DetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function DetailPage({ params }: DetailPageProps) {
  const { id } = await params;
  const trip = getTripById(id);

  if (!trip) {
    notFound();
  }

  const getStatusColor = (status: Trip["status"]) => {
    switch (status) {
      case "planning":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "ongoing":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "completed":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: Trip["status"]) => {
    switch (status) {
      case "planning":
        return "计划中";
      case "ongoing":
        return "进行中";
      case "completed":
        return "已完成";
      default:
        return status;
    }
  };

  const calculateDays = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <Navigation />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          href="/list"
          className="inline-flex items-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 mb-6 transition-colors"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          返回列表
        </Link>

        {/* Header */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden mb-6">
          <div className="h-64 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center">
            <h1 className="text-4xl font-bold text-white text-center px-4">
              {trip.destination}
            </h1>
          </div>
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                  {trip.title}
                </h2>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                    trip.status
                  )}`}
                >
                  {getStatusText(trip.status)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Description Card */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-md border border-zinc-200 dark:border-zinc-800 p-6">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
              行程描述
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {trip.description}
            </p>
          </div>

          {/* Info Card */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-md border border-zinc-200 dark:border-zinc-800 p-6">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
              行程信息
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-zinc-600 dark:text-zinc-400">目的地</span>
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {trip.destination}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600 dark:text-zinc-400">出发日期</span>
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {trip.startDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600 dark:text-zinc-400">返回日期</span>
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {trip.endDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600 dark:text-zinc-400">行程天数</span>
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {calculateDays(trip.startDate, trip.endDate)} 天
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-200 dark:border-zinc-800 pt-3">
                <span className="text-zinc-600 dark:text-zinc-400">预算</span>
                <span className="font-bold text-lg text-zinc-900 dark:text-zinc-100">
                  ¥{trip.budget.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-md border border-zinc-200 dark:border-zinc-800 p-6 mb-6">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
            标签
          </h3>
          <div className="flex flex-wrap gap-2">
            {trip.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Link
            href="/list"
            className="flex-1 px-6 py-3 border-2 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 rounded-lg font-medium text-center hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            返回列表
          </Link>
          <Link
            href="/form"
            className="flex-1 px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-lg font-medium text-center hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
          >
            创建新旅行
          </Link>
        </div>
      </main>
    </div>
  );
}

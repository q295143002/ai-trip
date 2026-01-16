import Link from "next/link";
import Navigation from "@/components/Navigation";
import { mockTrips } from "@/lib/data";

export default function Home() {
  const featuredTrips = mockTrips.slice(0, 3);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            欢迎来到罗丹妮之家
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
            您的智能旅行规划助手，让每一次旅行都成为美好回忆
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/list"
              className="px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-lg font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
            >
              查看所有旅行
            </Link>
            <Link
              href="/form"
              className="px-6 py-3 border-2 border-zinc-900 dark:border-zinc-100 text-zinc-900 dark:text-zinc-100 rounded-lg font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
            >
              创建新旅行
            </Link>
          </div>
        </div>

        {/* Featured Trips */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
            精选旅行计划
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTrips.map((trip) => (
              <Link
                key={trip.id}
                href={`/detail/${trip.id}`}
                className="bg-white dark:bg-zinc-900 rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden border border-zinc-200 dark:border-zinc-800"
              >
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {trip.destination.split(",")[0]}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                    {trip.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3 line-clamp-2">
                    {trip.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {trip.startDate} - {trip.endDate}
                    </span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      ¥{trip.budget.toLocaleString()}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 border border-zinc-200 dark:border-zinc-800 text-center">
            <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
              {mockTrips.length}
            </div>
            <div className="text-zinc-600 dark:text-zinc-400">旅行计划</div>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 border border-zinc-200 dark:border-zinc-800 text-center">
            <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
              {mockTrips.filter((t) => t.status === "completed").length}
            </div>
            <div className="text-zinc-600 dark:text-zinc-400">已完成</div>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 border border-zinc-200 dark:border-zinc-800 text-center">
            <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
              {mockTrips.filter((t) => t.status === "planning").length}
            </div>
            <div className="text-zinc-600 dark:text-zinc-400">计划中</div>
          </div>
        </div>
      </main>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import { mockTrips } from "@/lib/data";
import { Trip } from "@/types/trip";

export default function ListPage() {
  const [filter, setFilter] = useState<Trip["status"] | "all">("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTrips = mockTrips.filter((trip) => {
    const matchesFilter = filter === "all" || trip.status === filter;
    const matchesSearch =
      trip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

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

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            旅行列表
          </h1>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="搜索旅行计划..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-500"
            />
            <div className="flex gap-2">
              {(["all", "planning", "ongoing", "completed"] as const).map(
                (status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      filter === status
                        ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black"
                        : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {status === "all" ? "全部" : getStatusText(status)}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Results Count */}
          <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
            共找到 {filteredTrips.length} 个旅行计划
          </div>
        </div>

        {/* Trip List */}
        {filteredTrips.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              没有找到匹配的旅行计划
            </p>
            <Link
              href="/form"
              className="text-zinc-900 dark:text-zinc-100 font-medium hover:underline"
            >
              创建新的旅行计划
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrips.map((trip) => (
              <Link
                key={trip.id}
                href={`/detail/${trip.id}`}
                className="bg-white dark:bg-zinc-900 rounded-lg shadow-md hover:shadow-xl transition-all duration-200 overflow-hidden border border-zinc-200 dark:border-zinc-800 group"
              >
                <div className="h-48 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center relative overflow-hidden">
                  <span className="text-white text-2xl font-bold z-10">
                    {trip.destination.split(",")[0]}
                  </span>
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        trip.status
                      )}`}
                    >
                      {getStatusText(trip.status)}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors">
                    {trip.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2">
                    {trip.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {trip.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm border-t border-zinc-200 dark:border-zinc-800 pt-4">
                    <div className="text-zinc-500 dark:text-zinc-400">
                      <div>{trip.startDate}</div>
                      <div className="text-xs">至 {trip.endDate}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-zinc-900 dark:text-zinc-100">
                        ¥{trip.budget.toLocaleString()}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        预算
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

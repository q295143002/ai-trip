import { Trip } from "@/types/trip";

export const mockTrips: Trip[] = [
  {
    id: "1",
    title: "日本东京樱花之旅",
    destination: "东京, 日本",
    description: "春季樱花盛开的季节，计划游览东京的著名景点，包括上野公园、浅草寺、新宿御苑等。体验日本传统文化和现代都市的完美结合。",
    startDate: "2024-04-01",
    endDate: "2024-04-07",
    budget: 15000,
    status: "planning",
    tags: ["樱花", "文化", "购物"],
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "泰国曼谷美食探索",
    destination: "曼谷, 泰国",
    description: "深入探索曼谷的街头美食文化，品尝正宗的泰式料理，参观大皇宫和卧佛寺，体验泰式按摩和水上市场。",
    startDate: "2024-05-10",
    endDate: "2024-05-15",
    budget: 8000,
    status: "planning",
    tags: ["美食", "文化", "休闲"],
    createdAt: "2024-02-01",
  },
  {
    id: "3",
    title: "法国巴黎浪漫之旅",
    destination: "巴黎, 法国",
    description: "游览埃菲尔铁塔、卢浮宫、塞纳河等经典景点，品尝法式大餐，感受浪漫之都的魅力。",
    startDate: "2024-06-01",
    endDate: "2024-06-10",
    budget: 25000,
    status: "ongoing",
    tags: ["浪漫", "艺术", "美食"],
    createdAt: "2024-01-20",
  },
  {
    id: "4",
    title: "马尔代夫海岛度假",
    destination: "马尔代夫",
    description: "在碧海蓝天的马尔代夫享受悠闲的海岛时光，体验浮潜、潜水等水上活动，入住水上别墅。",
    startDate: "2024-03-15",
    endDate: "2024-03-22",
    budget: 30000,
    status: "completed",
    tags: ["海岛", "度假", "水上运动"],
    createdAt: "2024-01-10",
  },
  {
    id: "5",
    title: "云南大理丽江古城游",
    destination: "大理, 丽江, 云南",
    description: "漫步在古城的石板路上，感受纳西族文化，欣赏苍山洱海的美景，品尝云南特色美食。",
    startDate: "2024-07-01",
    endDate: "2024-07-08",
    budget: 6000,
    status: "planning",
    tags: ["古城", "自然", "文化"],
    createdAt: "2024-02-10",
  },
  {
    id: "6",
    title: "新疆天山天池之旅",
    destination: "乌鲁木齐, 新疆",
    description: "探索新疆的自然风光，游览天山天池、吐鲁番火焰山，体验维吾尔族文化，品尝新疆美食。",
    startDate: "2024-08-10",
    endDate: "2024-08-18",
    budget: 10000,
    status: "planning",
    tags: ["自然", "文化", "美食"],
    createdAt: "2024-02-15",
  },
];

export function getTripById(id: string): Trip | undefined {
  return mockTrips.find((trip) => trip.id === id);
}

export function getTripsByStatus(status?: Trip["status"]): Trip[] {
  if (!status) return mockTrips;
  return mockTrips.filter((trip) => trip.status === status);
}

export interface Trip {
  id: string;
  title: string;
  destination: string;
  description: string;
  startDate: string;
  endDate: string;
  budget: number;
  status: "planning" | "ongoing" | "completed";
  image?: string;
  tags: string[];
  createdAt: string;
}

export interface TripFormData {
  title: string;
  destination: string;
  description: string;
  startDate: string;
  endDate: string;
  budget: string;
  tags: string;
}

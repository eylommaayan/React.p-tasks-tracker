export interface Task {
  id: string;
  date: string;
  type: string;
  completed: boolean;
}

export type FilterType = "all" | "active" | "completed";
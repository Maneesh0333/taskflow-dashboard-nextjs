import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Task = {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "completed";
  dueDate: string;
};

type TaskStore = {
  tasks: Task[];
  filterStatus: string;
  sortOrder: string;
  searchQuery: string;

  addTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  editTask: (task: Task) => void;
  changeStatus: (id: string, status: Task["status"]) => void;

  setFilterStatus: (status: string) => void;
  setSortOrder: (order: string) => void;
  setSearchQuery: (query: string) => void;

  getFilteredTasks: () => Task[];
};

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      filterStatus: "all",
      sortOrder: "earliest",
      searchQuery: "",

      addTask: (task) =>
        set((state) => ({
          tasks: [...state.tasks, task],
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),

      editTask: (updatedTask) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === updatedTask.id ? updatedTask : t
          ),
        })),

      changeStatus: (id, status) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, status } : t
          ),
        })),

      setFilterStatus: (status) => set({ filterStatus: status }),
      setSortOrder: (order) => set({ sortOrder: order }),
      setSearchQuery: (query) => set({ searchQuery: query }),

      getFilteredTasks: () => {
        const { tasks, filterStatus, sortOrder, searchQuery } = get();

        return tasks
          .filter((task) => {
            const matchesStatus =
              filterStatus === "all" || task.status === filterStatus;

            const matchesSearch =
              task.title
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
              task.description
                .toLowerCase()
                .includes(searchQuery.toLowerCase());

            return matchesStatus && matchesSearch;
          })
          .sort((a, b) => {
            const aTime = new Date(a.dueDate || 0).getTime();
            const bTime = new Date(b.dueDate || 0).getTime();

            return sortOrder === "earliest"
              ? aTime - bTime
              : bTime - aTime;
          });
      },
    }),
    {
      name: "task-storage",
    }
  )
);
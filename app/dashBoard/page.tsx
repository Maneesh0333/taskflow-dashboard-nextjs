"use client";

import { TaskModal } from "@/components/task-modal";
import { ModeToggle } from "@/components/mode-toggle";
import { SearchBar } from "@/components/searchBar";
import { SelectDropDown } from "@/components/selectDropDown";
import { StatCard } from "@/components/statCard";
import { TaskCard } from "@/components/taskCard";
import { Button } from "@/components/ui/button";
import { useMemo } from "react";
import dayjs from "dayjs";
import { useTaskStore } from "@/store/useTaskStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";

export default function DashBoard() {
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();

  const tasks = useTaskStore((s) => s.tasks);
  const filterStatus = useTaskStore((s) => s.filterStatus);
  const sortOrder = useTaskStore((s) => s.sortOrder);
  const searchQuery = useTaskStore((s) => s.searchQuery);

  const addTask = useTaskStore((s) => s.addTask);
  const deleteTask = useTaskStore((s) => s.deleteTask);
  const editTask = useTaskStore((s) => s.editTask);
  const changeStatus = useTaskStore((s) => s.changeStatus);

  const setFilterStatus = useTaskStore((s) => s.setFilterStatus);
  const setSortOrder = useTaskStore((s) => s.setSortOrder);

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesStatus =
          filterStatus === "all" || task.status === filterStatus;

        const matchesSearch =
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesStatus && matchesSearch;
      })
      .sort((a, b) => {
        const aTime = new Date(a.dueDate || 0).getTime();
        const bTime = new Date(b.dueDate || 0).getTime();

        return sortOrder === "earliest" ? aTime - bTime : bTime - aTime;
      });
  }, [tasks, filterStatus, sortOrder, searchQuery]);

  const stats = useMemo(() => {
    const total = tasks.length;

    const inProgress = tasks.filter((t) => t.status === "in-progress").length;

    const todo = tasks.filter((t) => t.status === "todo").length;

    const completed = tasks.filter((t) => t.status === "completed").length;

    return { total, inProgress, todo, completed };
  }, [tasks]);

  return (
    <div className="flex flex-col flex-1 p-8">
      {/* HEADER */}
      <header className="flex flex-col">
        <div className="flex justify-between gap-3">
          <div className="flex flex-col">
            <h2 className="text-4xl font-extrabold">Dashboard</h2>
          <p className="text-sm">{dayjs().format("dddd, MMMM D, YYYY")}</p>
          </div>

          <div className="flex gap-3 flex-wrap">
            <Button
              onClick={() => {
                logout();
                router.replace("/login");
              }}
              className="cursor-pointer"
            >
              Logout
            </Button>

            <ModeToggle />

            <TaskModal
            title="Add Task"
            trigger={
              <Button variant="outline" className="cursor-pointer">
                + New Task
              </Button>
            }
            onSubmit={addTask}
          />
          </div>

          
        </div>

  
      </header>

      {/* STATS */}
      <div className="grid grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-1 gap-3 mt-10">
        <StatCard title="Total Tasks" stat={stats.total} />
        <StatCard title="In Progress" stat={stats.inProgress} />
        <StatCard title="To Do" stat={stats.todo} />
        <StatCard title="Completed" stat={stats.completed} />
      </div>

      {/* SEARCH + FILTER */}
      <div className="flex flex-col gap-5 mt-8">
        <SearchBar />

        <div className="grid grid-cols-2 gap-5">
          <SelectDropDown
            placeholder="Filter status"
            value={filterStatus}
            onChange={setFilterStatus}
            items={[
              { label: "All", value: "all" },
              { label: "To Do", value: "todo" },
              { label: "In Progress", value: "in-progress" },
              { label: "Completed", value: "completed" },
            ]}
          />

          <SelectDropDown
            placeholder="Sort by"
            value={sortOrder}
            onChange={setSortOrder}
            items={[
              { label: "Due: Earliest", value: "earliest" },
              { label: "Due: Latest", value: "latest" },
            ]}
          />
        </div>
      </div>

      {/* TASK LIST */}
      {filteredTasks.length > 0 ? (
        <div className="grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-4 mt-8">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={deleteTask}
              onEdit={editTask}
              onStatusChange={changeStatus}
            />
          ))}
        </div>
      ) : (
        <div className="flex-1 flex items-center min-h-60 justify-center">
          No Task
        </div>
      )}
    </div>
  );
}

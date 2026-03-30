import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SquarePen, Trash } from "lucide-react";
import { TaskModal } from "./task-modal";
import { Task } from "@/store/useTaskStore";

const statusStyles = {
  todo: "bg-gray-200 text-gray-800",
  "in-progress": "bg-blue-200 text-blue-800",
  completed: "bg-green-200 text-green-800",
};

type Props = {
  task: Task;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onStatusChange: (id: string, status: Task["status"]) => void;
};

export function TaskCard({
  task,
  onDelete,
  onEdit,
  onStatusChange,
}: Props) {
  return (
    <Card className="w-full hover:shadow-md transition">
      <CardHeader>
        <CardTitle className="flex justify-between items-start">
          {/* LEFT */}
          <div className="flex flex-col gap-2">
            {/* STATUS */}
            <span
              className={`text-xs px-3 py-1 w-fit rounded-full font-medium ${statusStyles[task.status]}`}
            >
              {task.status === "todo"
                ? "To Do"
                : task.status === "in-progress"
                ? "In Progress"
                : "Completed"}
            </span>

            {/* TITLE */}
            <h2 className="text-xl font-bold leading-tight">
              {task.title}
            </h2>
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-2 bg-foreground/80 rounded-xl px-2 py-1">
            <TaskModal
              title="Edit Task"
              initialData={task}
              onSubmit={onEdit}
              trigger={
                <SquarePen
                  size={16}
                  className="cursor-pointer text-background hover:scale-110 transition"
                />
              }
            />

            <div className="w-[1.5px] h-full bg-background/50" />

            <Trash
              onClick={() => onDelete(task.id)}
              size={16}
              className="cursor-pointer text-background hover:text-red-400 transition"
            />
          </div>
        </CardTitle>
      </CardHeader>

      {/* DESCRIPTION */}
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3">
          {task.description || "No description"}
        </p>
      </CardContent>

      {/* FOOTER */}
      <CardFooter className="flex flex-col items-start gap-3">
        {/* DATE */}
        <span className="text-xs text-muted-foreground">
          📅 {task.dueDate || "No due date"}
        </span>

        {/* STATUS ACTIONS */}
        <div className="flex gap-2 flex-wrap">
          {task.status !== "todo" && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onStatusChange(task.id, "todo")}
            >
              To Do
            </Button>
          )}

          {task.status !== "in-progress" && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onStatusChange(task.id, "in-progress")}
            >
              In Progress
            </Button>
          )}

          {task.status !== "completed" && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onStatusChange(task.id, "completed")}
            >
              Done
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
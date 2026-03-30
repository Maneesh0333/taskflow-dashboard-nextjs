import { TaskCard } from "@/components/taskCard";
import { Task } from "@/store/useTaskStore";
import { render, screen } from "@testing-library/react";

const mockTask: Task = {
  id: "1",
  title: "Test Task",
  description: "Test Desc",
  status: "todo",
  dueDate: "2026-01-01",
};

describe("TaskCard", () => {
  it("renders task data", () => {
    render(
      <TaskCard
        task={mockTask}
        onDelete={jest.fn()}
        onEdit={jest.fn()}
        onStatusChange={jest.fn()}
      />
    );

    expect(screen.getByText("Test Task")).toBeInTheDocument();
    expect(screen.getByText("Test Desc")).toBeInTheDocument();
    expect(screen.getByText("To Do")).toBeInTheDocument();
  });
});
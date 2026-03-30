import { useTaskStore } from "@/store/useTaskStore";

describe("Task Store", () => {
  beforeEach(() => {
    useTaskStore.setState({
      tasks: [],
      filterStatus: "all",
      sortOrder: "earliest",
      searchQuery: "",
    });
  });

  it("adds a task", () => {
    const { addTask } = useTaskStore.getState();

    addTask({
      id: "1",
      title: "Test Task",
      description: "Testing",
      status: "todo",
      dueDate: "2026-01-01",
    });

    const tasks = useTaskStore.getState().tasks;

    expect(tasks.length).toBe(1);
    expect(tasks[0].title).toBe("Test Task");
  });

  it("deletes a task", () => {
    const { addTask, deleteTask } = useTaskStore.getState();

    addTask({
      id: "1",
      title: "Test",
      description: "Test",
      status: "todo",
      dueDate: "",
    });

    deleteTask("1");

    expect(useTaskStore.getState().tasks.length).toBe(0);
  });
});
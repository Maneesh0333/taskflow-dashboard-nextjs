import { StatCard } from "@/components/statCard";
import { render, screen } from "@testing-library/react";

describe("StatCard", () => {
  it("renders title and stat correctly", () => {
    render(<StatCard title="Total Tasks" stat={10} />);

    expect(screen.getByText("Total Tasks")).toBeInTheDocument();
    expect(screen.getByText("10")).toBeInTheDocument();
  });

  it("renders different values dynamically", () => {
    render(<StatCard title="Completed" stat={5} />);

    expect(screen.getByText("Completed")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("handles zero value", () => {
    render(<StatCard title="Pending" stat={0} />);

    expect(screen.getByText("Pending")).toBeInTheDocument();
    expect(screen.getByText("0")).toBeInTheDocument();
  });
});